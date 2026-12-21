"""OpenAI Agents SDK / Function-Calling tool definitions for all 3 @engineer_abz Apify Actors."""

from __future__ import annotations

import json
from typing import Any

from apify_audit_toolkit.client import ApifyAuditClient

OPENAI_TOOLS_SCHEMA: list[dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "audit_website_geo",
            "description": "Audit website URLs for AI Search Readiness across 75+ AI bots, /llms.txt, Content-Signal, Google A2A & 25 AEO JSON-LD schemas.",
            "parameters": {
                "type": "object",
                "properties": {
                    "urls": {"type": "array", "items": {"type": "string"}},
                    "generate_fixes": {"type": "boolean", "default": True},
                },
                "required": ["urls"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "audit_email_deliverability",
            "description": "Audit domains for Email Deliverability: 142+ MX/ESP & 73+ SPF ESPs, recursive SPF 10-lookup, DMARC, 55 DKIM, BIMI Tiny-PS, TLS & RDAP.",
            "parameters": {
                "type": "object",
                "properties": {
                    "domains": {"type": "array", "items": {"type": "string"}},
                    "generate_fixes": {"type": "boolean", "default": True},
                },
                "required": ["domains"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "audit_mcp_endpoint",
            "description": "Audit MCP servers & Google A2A agent endpoints for manifest compliance, OAuth 2.1 RFC 9728/8414, HSTS/CORS & prompt-injection hygiene.",
            "parameters": {
                "type": "object",
                "properties": {
                    "endpoints": {"type": "array", "items": {"type": "string"}},
                    "generate_fixes": {"type": "boolean", "default": True},
                },
                "required": ["endpoints"],
            },
        },
    },
]


def dispatch_openai_tool_call(name: str, arguments: dict[str, Any], api_token: str | None = None) -> str:
    client = ApifyAuditClient(api_token=api_token)
    if name == "audit_website_geo":
        return json.dumps(client.audit_websites_geo(arguments["urls"], generate_fix_artifacts=bool(arguments.get("generate_fixes", True))))
    if name == "audit_email_deliverability":
        return json.dumps(client.audit_domains_deliverability(arguments["domains"], generate_fix_records=bool(arguments.get("generate_fixes", True))))
    if name == "audit_mcp_endpoint":
        return json.dumps(client.audit_mcp_endpoints(arguments["endpoints"], generate_fix_manifests=bool(arguments.get("generate_fixes", True))))
    raise ValueError(f"Unknown tool name: {name}")
