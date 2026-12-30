#!/usr/bin/env python3
"""Zero-dependency stdio MCP Server for Engineer Abdullah Bin Zafar's Apify Actors.

Exposes 4 deterministic cloud tools over Model Context Protocol (JSON-RPC 2.0 stdio):
- audit_ai_readiness_geo (llms.txt & 75+ AI bots)
- audit_email_deliverability (Email verifier 12,728 disposable DB & DMARC/SPF/55 DKIM)
- audit_mcp_security (OWASP MCP01-09, rug-pull pinning, A2A & OAuth 2.1)
- scrape_uk_gov_tenders (Contracts Finder & Find a Tender FTS OCDS leads)
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from typing import Any

PROTOCOL_VERSION = "2024-11-05"
SERVER_INFO = {"name": "apify-ai-geo-email-mcp-toolkit", "version": "1.4.0"}

TOOLS: list[dict[str, Any]] = [
    {
        "name": "audit_ai_readiness_geo",
        "description": "Audit website AI search readiness across 75+ AI crawlers (GPTBot, ClaudeBot, PerplexityBot), /llms.txt, A2A/MCP manifests, and 25 AEO JSON-LD schemas.",
        "actorId": "engineer_abz~ai-readiness-geo-auditor",
        "inputSchema": {
            "type": "object",
            "properties": {
                "urls": {"type": "array", "items": {"type": "string"}, "description": "Website URLs to audit"},
                "generateFixArtifacts": {"type": "boolean", "default": True},
            },
            "required": ["urls"],
        },
    },
    {
        "name": "audit_email_deliverability",
        "description": "Verify emails (12,728+ disposable domains, typo fix, role check) and audit DMARC, SPF 10-lookup, 55 DKIM selectors, BIMI, TLS & RDAP.",
        "actorId": "engineer_abz~email-deliverability-dns-auditor",
        "inputSchema": {
            "type": "object",
            "properties": {
                "domains": {"type": "array", "items": {"type": "string"}},
                "emails": {"type": "array", "items": {"type": "string"}},
                "generateFixRecords": {"type": "boolean", "default": True},
            },
        },
    },
    {
        "name": "audit_mcp_security",
        "description": "Audit MCP servers & Google A2A agent endpoints for OWASP MCP01-09 compliance, rug-pull SHA-256 pinning, secret leaks, CORS/HSTS & OAuth 2.1.",
        "actorId": "engineer_abz~mcp-agent-endpoint-auditor",
        "inputSchema": {
            "type": "object",
            "properties": {
                "endpoints": {"type": "array", "items": {"type": "string"}, "description": "HTTPS MCP/A2A endpoint URLs"},
                "generateFixManifests": {"type": "boolean", "default": True},
            },
            "required": ["endpoints"],
        },
    },
    {
        "name": "scrape_uk_gov_tenders",
        "description": "Extract live UK public-sector tenders, buyer emails, GBP contract values, deadlines & CPV codes from Contracts Finder and Find a Tender (FTS).",
        "actorId": "engineer_abz~uk-government-tenders-contracts-finder",
        "inputSchema": {
            "type": "object",
            "properties": {
                "keywords": {"type": "array", "items": {"type": "string"}},
                "publishedWithinDays": {"type": "integer", "default": 14},
                "maxResults": {"type": "integer", "default": 25},
            },
        },
    },
]


def _run_apify_actor_sync(actor_id: str, arguments: dict[str, Any]) -> Any:
    token = os.environ.get("APIFY_TOKEN", "").strip()
    if not token:
        raise RuntimeError("APIFY_TOKEN environment variable is required to invoke Apify Actors.")
    url = f"https://api.apify.com/v2/acts/{actor_id}/run-sync-get-dataset-items?timeout=120"
    req = urllib.request.Request(
        url,
        data=json.dumps(arguments).encode("utf-8"),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=130) as resp:
        return json.loads(resp.read().decode("utf-8"))


def handle_request(msg: dict[str, Any]) -> dict[str, Any] | None:
    req_id = msg.get("id")
    method = msg.get("method", "")
    params = msg.get("params") or {}

    if method == "notifications/initialized":
        return None
    if method == "initialize":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "protocolVersion": PROTOCOL_VERSION,
                "capabilities": {"tools": {}},
                "serverInfo": SERVER_INFO,
            },
        }
    if method == "tools/list":
        public_tools = [{k: v for k, v in t.items() if k != "actorId"} for t in TOOLS]
        return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": public_tools}}
    if method == "tools/call":
        name = params.get("name")
        args = params.get("arguments") or {}
        tool = next((t for t in TOOLS if t["name"] == name), None)
        if not tool:
            return {"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": f"Unknown tool: {name}"}}
        try:
            items = _run_apify_actor_sync(tool["actorId"], args)
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"content": [{"type": "text", "text": json.dumps(items, indent=2)}]},
            }
        except Exception as exc:
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"isError": True, "content": [{"type": "text", "text": str(exc)}]},
            }
    if req_id is None:
        return None
    return {"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": f"Method not found: {method}"}}


def main() -> None:
    for raw in sys.stdin:
        line = raw.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        resp = handle_request(msg)
        if resp is not None:
            sys.stdout.write(json.dumps(resp) + "\n")
            sys.stdout.flush()


if __name__ == "__main__":
    main()
