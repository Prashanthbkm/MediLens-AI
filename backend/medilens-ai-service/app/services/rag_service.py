import os
import time
import logging
import threading
from uuid import UUID

from psycopg2.extras import RealDictCursor, register_uuid
from psycopg2.pool import ThreadedConnectionPool
from pgvector import Vector
from pgvector.psycopg2 import register_vector

from app.services.embedding_service import EmbeddingService

logger = logging.getLogger(__name__)


class _VectorConnectionPool(ThreadedConnectionPool):
    def _connect(self, key=None):
        connection = super()._connect(key)
        register_uuid(conn_or_curs=connection)
        register_vector(connection)
        return connection


class RAGService:

    _pool = None
    _pool_lock = threading.Lock()

    @classmethod
    def get_pool(cls) -> _VectorConnectionPool:
        if cls._pool is None:
            with cls._pool_lock:
                if cls._pool is None:
                    password = os.getenv("DATABASE_PASSWORD")
                    if not password:
                        raise RuntimeError("DATABASE_PASSWORD is missing.")

                    min_conn = int(os.getenv("DATABASE_POOL_MIN", "1"))
                    max_conn = int(os.getenv("DATABASE_POOL_MAX", "10"))

                    cls._pool = _VectorConnectionPool(
                        minconn=min_conn,
                        maxconn=max_conn,
                        host=os.getenv("DATABASE_HOST", "localhost"),
                        port=os.getenv("DATABASE_PORT", "5432"),
                        dbname=os.getenv("DATABASE_NAME", "medilens_db"),
                        user=os.getenv("DATABASE_USER", "postgres"),
                        password=password,
                    )
        return cls._pool

    @classmethod
    def get_connection(cls):
        return cls.get_pool().getconn()

    @classmethod
    def release_connection(cls, connection, close: bool = False):
        if connection is None:
            return

        if not connection.closed and not close:
            try:
                connection.rollback()
            except Exception:
                close = True

        pool = cls._pool
        if pool is not None:
            pool.putconn(connection, close=close)
        elif not connection.closed:
            connection.close()

    @staticmethod
    def split_into_chunks(
        text: str,
        chunk_size: int = 1200,
        overlap: int = 200,
    ) -> list[str]:
        text = " ".join(text.split())

        if not text:
            return []

        chunks = []
        start = 0

        while start < len(text):
            end = min(start + chunk_size, len(text))
            chunk = text[start:end].strip()

            if chunk:
                chunks.append(chunk)

            if end == len(text):
                break

            start = end - overlap

        return chunks

    @classmethod
    def ingest_report(
        cls,
        report_id: UUID,
        user_id: UUID,
        report_text: str,
    ) -> dict:
        started = time.perf_counter()
        chunks = cls.split_into_chunks(report_text)

        if not chunks:
            raise ValueError("No valid text found to index.")

        embeddings = EmbeddingService.generate_embeddings(chunks)

        if len(embeddings) != len(chunks):
            raise ValueError("Embedding count does not match the number of chunks.")

        connection = cls.get_connection()

        try:
            with connection:
                with connection.cursor() as cursor:
                    # Serialize indexing requests per report/user pair within transaction
                    cursor.execute(
                        """
                        SELECT pg_advisory_xact_lock(
                            hashtext(%s),
                            hashtext(%s)
                        )
                        """,
                        (str(report_id), str(user_id)),
                    )

                    cursor.execute(
                        """
                        DELETE FROM report_chunks
                        WHERE report_id = %s
                          AND user_id = %s
                        """,
                        (report_id, user_id),
                    )

                    for index, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
                        cursor.execute(
                            """
                            INSERT INTO report_chunks
                            (
                                report_id,
                                user_id,
                                chunk_text,
                                chunk_index,
                                embedding
                            )
                            VALUES (%s, %s, %s, %s, %s)
                            """,
                            (
                                report_id,
                                user_id,
                                chunk,
                                index,
                                Vector(embedding),
                            ),
                        )

            latency_ms = round((time.perf_counter() - started) * 1000, 1)
            logger.info(
                "Report indexed successfully: report_id=%s chunks=%s latency_ms=%s",
                report_id,
                len(chunks),
                latency_ms,
            )

            return {
                "report_id": str(report_id),
                "chunks_created": len(chunks),
                "message": "Report indexed successfully.",
            }

        except Exception:
            logger.exception("Report ingestion failed for report_id=%s", report_id)
            raise

        finally:
            cls.release_connection(connection)

    @classmethod
    def retrieve_relevant_chunks(
        cls,
        report_id: UUID,
        user_id: UUID,
        question: str,
        limit: int = 5,
    ) -> list[dict]:
        started = time.perf_counter()
        query_embedding = EmbeddingService.generate_embedding(question)

        connection = cls.get_connection()

        try:
            with connection.cursor(cursor_factory=RealDictCursor) as cursor:
                cursor.execute(
                    """
                    SELECT
                        chunk_text,
                        chunk_index,
                        1 - (embedding <=> %s) AS similarity
                    FROM report_chunks
                    WHERE report_id = %s
                      AND user_id = %s
                      AND embedding IS NOT NULL
                    ORDER BY embedding <=> %s
                    LIMIT %s
                    """,
                    (
                        Vector(query_embedding),
                        report_id,
                        user_id,
                        Vector(query_embedding),
                        limit,
                    ),
                )

                rows = [dict(row) for row in cursor.fetchall()]

            latency_ms = round((time.perf_counter() - started) * 1000, 1)
            logger.info(
                "RAG retrieval finished: report_id=%s results=%s latency_ms=%s",
                report_id,
                len(rows),
                latency_ms,
            )
            return rows

        finally:
            cls.release_connection(connection)
