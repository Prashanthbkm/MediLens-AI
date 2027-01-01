package com.medilens.backend.service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Map;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import tools.jackson.databind.ObjectMapper;

@Service
public class MedicalAiClient {

    private static final Logger log = LoggerFactory.getLogger(MedicalAiClient.class);
    private static final Duration CONNECT_TIMEOUT = Duration.ofSeconds(10);
    private static final Duration REQUEST_TIMEOUT = Duration.ofSeconds(60);

    private final String baseUrl;
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;

    public MedicalAiClient(
            @Value("${medilens.ai.base-url:http://127.0.0.1:8000}") String baseUrl,
            ObjectMapper objectMapper) {

        this.baseUrl = normalizeBaseUrl(baseUrl);
        this.objectMapper = objectMapper;

        this.httpClient = HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .connectTimeout(CONNECT_TIMEOUT)
                .build();
    }

    /**
     * Removes trailing slashes and accidental /api or /api/v1 suffixes so
     * paths never become //api/v1/... or /api/api/v1/... (404 Not Found).
     */
    static String normalizeBaseUrl(String rawUrl) {
        if (rawUrl == null || rawUrl.isBlank()) {
            return "http://127.0.0.1:8000";
        }
        String cleaned = rawUrl.trim().replaceAll("/+$", "");
        if (cleaned.endsWith("/api/v1/medical")) {
            cleaned = cleaned.substring(0, cleaned.length() - "/api/v1/medical".length());
        } else if (cleaned.endsWith("/api/v1")) {
            cleaned = cleaned.substring(0, cleaned.length() - "/api/v1".length());
        } else if (cleaned.endsWith("/api")) {
            cleaned = cleaned.substring(0, cleaned.length() - "/api".length());
        }
        return cleaned.replaceAll("/+$", "");
    }

    public Map<String, Object> explainTestResult(Map<String, Object> requestBody) {
        return post("/api/v1/medical/explain-result", requestBody);
    }

    public Map<String, Object> aiExplainTestResult(Map<String, Object> requestBody) {
        return post("/api/v1/medical/ai-explain-result", requestBody);
    }

    public Map<String, Object> summarizeReport(String reportText) {
        return post(
                "/api/v1/medical/summarize-report",
                Map.of("report_text", reportText)
        );
    }

    public Map<String, Object> indexReport(
            UUID reportId,
            UUID userId,
            String reportText) {
        return post(
                "/api/v1/medical/ingest-report",
                Map.of(
                        "report_id", reportId.toString(),
                        "user_id", userId.toString(),
                        "report_text", reportText
                )
        );
    }

    public Map<String, Object> askReportQuestion(
            UUID reportId,
            UUID userId,
            String question) {
        return post(
                "/api/v1/medical/ask-report-rag",
                Map.of(
                        "report_id", reportId.toString(),
                        "user_id", userId.toString(),
                        "question", question
                )
        );
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> post(String path, Map<String, Object> requestBody) {
        long startNanos = System.nanoTime();
        String targetUrl = baseUrl + path;

        try {
            String jsonBody = objectMapper.writeValueAsString(requestBody);
            int requestBytes = jsonBody.getBytes(StandardCharsets.UTF_8).length;

            // Log metadata only — never log private medical report text (Blueprint §14)
            log.info("MediLens AI request -> POST {} ({} bytes)", path, requestBytes);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(targetUrl))
                    .timeout(REQUEST_TIMEOUT)
                    .header("Content-Type", "application/json")
                    .header("Accept", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody, StandardCharsets.UTF_8))
                    .build();

            HttpResponse<String> httpResponse = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8)
            );

            int statusCode = httpResponse.statusCode();
            String responseBody = httpResponse.body();
            long latencyMs = (System.nanoTime() - startNanos) / 1_000_000L;
            int responseBytes = responseBody == null
                    ? 0
                    : responseBody.getBytes(StandardCharsets.UTF_8).length;

            log.info(
                    "MediLens AI response <- {} status={} latencyMs={} ({} bytes)",
                    path,
                    statusCode,
                    latencyMs,
                    responseBytes
            );

            if (statusCode < 200 || statusCode >= 300) {
                log.warn("MediLens AI error HTTP {} for {} ({})", statusCode, targetUrl, latencyMs + "ms");
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "MediLens AI returned HTTP " + statusCode
                                + (statusCode == 404
                                        ? " — endpoint not found. Verify AI_SERVICE_URL points to the root FastAPI service."
                                        : ". Please try again.")
                );
            }

            return objectMapper.readValue(responseBody, Map.class);

        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            log.warn("MediLens AI request interrupted for {}", path);

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "MediLens AI request was interrupted.",
                    exception
            );

        } catch (IOException | IllegalArgumentException exception) {
            long latencyMs = (System.nanoTime() - startNanos) / 1_000_000L;
            log.error("MediLens AI communication failure for {} after {}ms", path, latencyMs, exception);

            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Unable to communicate with MediLens AI. The AI service may be waking up or unavailable.",
                    exception
            );
        }
    }
}
