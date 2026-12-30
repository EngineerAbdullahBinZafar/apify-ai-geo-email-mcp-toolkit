FROM python:3.12-slim

LABEL org.opencontainers.image.title="apify-ai-geo-email-mcp-toolkit" \
      org.opencontainers.image.description="Zero-dependency stdio MCP Server for AI Search GEO, Email Deliverability & Verification, OWASP MCP01-09 Security, and UK Gov OCDS Tenders." \
      org.opencontainers.image.source="https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="1.5.0"

RUN groupadd --system appgroup && useradd --system --gid appgroup --home /app --shell /sbin/nologin appuser

WORKDIR /app
COPY --chown=appuser:appgroup mcp/server.py /app/mcp/server.py

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

USER appuser

ENTRYPOINT ["python3", "/app/mcp/server.py"]
