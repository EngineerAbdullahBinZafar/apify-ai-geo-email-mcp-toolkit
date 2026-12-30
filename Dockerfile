FROM python:3.12-slim

WORKDIR /app
COPY mcp/server.py /app/mcp/server.py

ENV PYTHONUNBUFFERED=1
ENTRYPOINT ["python3", "/app/mcp/server.py"]
