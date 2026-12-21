"""OpenAI Agents SDK / Function-Calling JSON Tool Definitions for @engineer_abz Apify Actors."""

from __future__ import annotations

import json
from typing import Any

from apify_audit_toolkit import ApifyAuditClient

OPENAI_TOOLS_SCHEMA: list[dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "audit_website_ai_geo_readiness",
            "description": (
                "Audit one or more website URLs for AI Search Readiness (GEO/AEO) across 75 global AI bots "
                "(GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, DeepSeekBot, GrokBot), "
                "/llms.txt, A2A/MCP .well-known manifests, 25 AEO JSON-LD schemas, and SSR JS-walls."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "urls": {"type": "array", "items": {"type": "string"}, "description": "Website URLs or domains to audit"},
                    "generateFixArtifacts": {"type": "boolean", "default": True, "description": "Generate ready-to-deploy /llms.txt, robots.txt & JSON-LD"},
                },
                "required": ["urls"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "audit_domain_email_deliverability",
            "description": (
                "Audit one or more domains for email deliverability, spoofing risk, 142+ MX/ESP & 73+ outbound SPF SaaS ESPs, "
                "recursive SPF 10-lookup compliance, DMARC, 55 DKIM selectors, BIMI, MTA-STS, TLS :443, and RDAP."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "domains": {"type": "array", "items": {"type": "string"}, "description": "Domains, URLs, or email addresses to audit"},
                    "generateFixRecords": {"type": "boolean", "default": True, "description": "Generate flattened v=spf1, _dmarc, TLS-RPT & MTA-STS DNS records"},
                },
                "required": ["domains"],
            },
        },
    },
]


def execute_tool_call(name: str, arguments: dict[str, Any]) -> str:
    """Dispatch an OpenAI/Anthropic/Gemini tool call directly to @engineer_abz Apify Cloud Actors."""
    client = ApifyAuditClient()
    if name == "audit_website_ai_geo_readiness":
        res = client.audit_websites_geo(
            arguments["urls"],
            generate_fix_artifacts=bool(arguments.get("generateFixArtifacts", True)),
        )
        return json.dumps(res)
    if name == "audit_domain_email_deliverability":
        res = client.audit_domains_deliverability(
            arguments["domains"],
            generate_fix_records=bool(arguments.get("generateFixRecords", True)),
        )
        return json.dumps(res)
    raise ValueError(f"Unknown tool name: {name}")
