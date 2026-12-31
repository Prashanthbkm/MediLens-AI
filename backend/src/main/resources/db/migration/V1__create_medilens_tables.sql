CREATE TABLE users (
    id UUID PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP
);

CREATE TABLE medical_reports (
    id UUID PRIMARY KEY,
    user_id UUID,
    original_filename VARCHAR(255) NOT NULL,
    file_type VARCHAR(255),
    file_size_bytes BIGINT,
    extracted_text TEXT,
    processing_status VARCHAR(255),
    uploaded_at TIMESTAMP
);

CREATE TABLE test_results (
    id UUID PRIMARY KEY,
    report_id UUID NOT NULL REFERENCES medical_reports(id),
    test_name VARCHAR(255) NOT NULL,
    numeric_value NUMERIC(12, 4),
    text_value TEXT,
    unit VARCHAR(50),
    reference_range VARCHAR(100),
    result_flag VARCHAR(20),
    created_at TIMESTAMP
);