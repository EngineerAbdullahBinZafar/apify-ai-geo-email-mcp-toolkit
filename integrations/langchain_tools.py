"""LangChain / LangGraph tool wrappers for all 3 @engineer_abz Apify Cloud Actors."""

from __future__ import annotations

import json
from typing import Any

from apify_audit_toolkit.client import ApifyAuditClient


def build_langchain_tools(api_token: str | None = None) -> list[Any]:
    """Return LangChain StructuredTool instances for GEO, Email Deliverability, and MCP Security."""
    from langchain_core.tools import tool

    client = ApifyAuditClient(api_token=api_token)

    @tool("audit_website_ai_readiness_geo")
    def audit_website_ai_readiness_geo(url: str, generate_fixes: bool = True) -> str:
        """Audit a website URL across 75+ global AI crawlers, /llms.txt, Content-Signal, A2A/MCP manifests, and 25 AEO JSON-LD schemas."""
        res = client.audit_websites_geo([url], generate_fix_artifacts=generate_fixes, compact_mode=True)
        return json.dumps(res, indent=2)

    @tool("audit_domain_email_deliverability")
    def audit_domain_email_deliverability(domain: str, generate_fixes: bool = True) -> str:
        """Audit a domain for email deliverability, 142+ MX/ESPs, recursive SPF 10-lookup compliance, DMARC, 55 DKIM selectors, BIMI Tiny-PS, and TLS."""
        res = client.audit_domains_deliverability([domain], generate_fix_records=generate_fixes, compact_mode=True)
        return json.dumps(res, indent=2)

    @tool("audit_mcp_agent_endpoint_security")
    def audit_mcp_agent_endpoint_security(endpoint_url: str, generate_fixes: bool = True) -> str:
        """Audit an MCP or Google A2A agent endpoint for mcp.json, agent-card.json, OAuth 2.1 RFC 9728/8414, CORS/HSTS, and prompt-injection hygiene."""
        res = client.audit_mcp_endpoints([endpoint_url], generate_fix_manifests=generate_fixes, compact_mode=True)
        return json.dumps(res, indent=2)

    return [audit_website_ai_readiness_geo, audit_domain_email_deliverability, audit_mcp_agent_endpoint_security]
