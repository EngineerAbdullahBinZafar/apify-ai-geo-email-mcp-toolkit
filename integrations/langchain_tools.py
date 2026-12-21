"""Drop-in LangChain & CrewAI tool wrappers for @engineer_abz Apify Store Actors."""

from __future__ import annotations

import json
from typing import Any

from apify_audit_toolkit import ApifyAuditClient


def audit_website_geo_tool(url: str, generate_fixes: bool = True) -> str:
    """Audit a website across 75+ global AI bots, /llms.txt, A2A/MCP manifests, 25 AEO schemas & SSR JS-walls.

    Returns compact JSON with 0-100 GEO score, blocked AI bots, and optional drop-in fix files.
    Requires APIFY_TOKEN env var ($5/month free credits at https://apify.com).
    """
    client = ApifyAuditClient()
    results = client.audit_websites_geo([url], generate_fix_artifacts=generate_fixes, compact_mode=True)
    return json.dumps(results[0] if results else {"error": "No result returned"}, indent=2)


def audit_domain_deliverability_tool(domain: str, generate_fixes: bool = True) -> str:
    """Audit a domain for email deliverability, 142+ MX/ESP & 73+ outbound SPF SaaS providers, SPF 10-lookup limit, DMARC, 55 DKIM selectors, BIMI, MTA-STS, TLS & RDAP.

    Returns compact JSON with 0-100 score, spoofingRisk, and optional flattened SPF/DMARC fix records.
    Requires APIFY_TOKEN env var ($5/month free credits at https://apify.com).
    """
    client = ApifyAuditClient()
    results = client.audit_domains_deliverability([domain], generate_fix_records=generate_fixes, compact_mode=True)
    return json.dumps(results[0] if results else {"error": "No result returned"}, indent=2)


def get_langchain_tools() -> list[Any]:
    """Return LangChain StructuredTool instances if langchain_core is installed."""
    from langchain_core.tools import StructuredTool  # type: ignore

    return [
        StructuredTool.from_function(
            func=audit_website_geo_tool,
            name="audit_website_ai_geo_readiness",
            description=(
                "Audit any website URL for AI Search Readiness (ChatGPT, Claude, Perplexity, Gemini, DeepSeek, Grok). "
                "Checks 75 AI crawlers in robots.txt, /llms.txt, A2A/MCP manifests, 25 AEO JSON-LD schemas, and generates drop-in fixes."
            ),
        ),
        StructuredTool.from_function(
            func=audit_domain_deliverability_tool,
            name="audit_domain_email_deliverability",
            description=(
                "Audit any domain for email deliverability & spoofing risk across 142+ MX/ESP providers, 73+ outbound SPF ESPs, "
                "recursive SPF 10-lookup compliance, DMARC, 55 DKIM selectors, BIMI, MTA-STS, TLS :443, and flattened SPF/DMARC fixes."
            ),
        ),
    ]
