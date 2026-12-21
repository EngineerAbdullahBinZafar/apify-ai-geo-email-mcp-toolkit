"""Thin, zero-dependency-bloat HTTP client for all 3 @engineer_abz Apify Cloud Actors."""

from __future__ import annotations

import os
from typing import Any

import httpx

AI_GEO_ACTOR = "engineer_abz~ai-readiness-geo-auditor"
EMAIL_DNS_ACTOR = "engineer_abz~email-deliverability-dns-auditor"
MCP_SECURITY_ACTOR = "engineer_abz~mcp-agent-endpoint-auditor"
APIFY_API_BASE = "https://api.apify.com/v2"


class ApifyAuditClient:
    """Client for AI Search Readiness (GEO/llms.txt), Email Deliverability (SPF/DMARC/TLS), and MCP/A2A Security Actors."""

    def __init__(self, api_token: str | None = None, *, timeout_secs: float = 180.0) -> None:
        token = (api_token or os.environ.get("APIFY_TOKEN") or "").strip()
        if not token:
            raise ValueError(
                "Missing Apify API token. Pass api_token=... or set APIFY_TOKEN env var "
                "(free $5/month credits available at https://apify.com)."
            )
        self._token = token
        self._timeout = timeout_secs

    def _headers(self) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self._token}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

    def _run_sync(self, actor_id: str, payload: dict[str, Any]) -> list[dict[str, Any]]:
        with httpx.Client(base_url=APIFY_API_BASE, headers=self._headers(), timeout=self._timeout) as client:
            resp = client.post(f"/acts/{actor_id}/run-sync-get-dataset-items", json=payload)
            resp.raise_for_status()
            data = resp.json()
            return data if isinstance(data, list) else []

    def audit_websites_geo(
        self,
        urls: list[str],
        *,
        compare_with_urls: list[str] | None = None,
        verify_llms_links: bool = False,
        crawl_sitemap_sample: bool = False,
        max_sitemap_pages: int = 3,
        generate_fix_artifacts: bool = True,
        generate_executive_report: bool = False,
        detect_changes: bool = False,
        compact_mode: bool = True,
        monitor_store_name: str = "ai-readiness-monitor-state",
    ) -> list[dict[str, Any]]:
        """Run AI Readiness, GEO & llms.txt Auditor across 75+ global AI crawlers & 25 AEO schemas."""
        payload = {
            "urls": urls,
            "compareWithUrls": compare_with_urls or [],
            "checkLlmsTxt": True,
            "verifyLlmsLinks": verify_llms_links,
            "checkWellKnownAndSitemap": True,
            "crawlSitemapSample": crawl_sitemap_sample,
            "maxSitemapPages": max_sitemap_pages,
            "compactMode": compact_mode,
            "generateFixArtifacts": generate_fix_artifacts,
            "generateExecutiveReport": generate_executive_report,
            "detectChangesSinceLastRun": detect_changes,
            "monitorStoreName": monitor_store_name,
        }
        return self._run_sync(AI_GEO_ACTOR, payload)

    def audit_domains_deliverability(
        self,
        domains: list[str],
        *,
        custom_dkim_selectors: list[str] | None = None,
        include_tls_check: bool = True,
        include_rdap: bool = True,
        include_dnsbl_check: bool = False,
        generate_fix_records: bool = True,
        generate_executive_report: bool = False,
        detect_changes: bool = False,
        compact_mode: bool = True,
        monitor_store_name: str = "email-deliverability-monitor-state",
    ) -> list[dict[str, Any]]:
        """Run Email Deliverability, DMARC, SPF (10-lookup & 255-char splitter), 55 DKIM, BIMI Tiny-PS & TLS DNS Auditor."""
        payload = {
            "domains": domains,
            "customDkimSelectors": custom_dkim_selectors or [],
            "includeTlsCheck": include_tls_check,
            "includeRdap": include_rdap,
            "includeDnsblCheck": include_dnsbl_check,
            "compactMode": compact_mode,
            "generateFixRecords": generate_fix_records,
            "generateExecutiveReport": generate_executive_report,
            "detectChangesSinceLastRun": detect_changes,
            "monitorStoreName": monitor_store_name,
        }
        return self._run_sync(EMAIL_DNS_ACTOR, payload)

    def audit_mcp_endpoints(
        self,
        endpoints: list[str],
        *,
        check_openapi: bool = True,
        check_oauth: bool = True,
        generate_fix_manifests: bool = True,
        generate_executive_report: bool = False,
        detect_changes: bool = False,
        compact_mode: bool = True,
        monitor_store_name: str = "mcp-endpoint-monitor-state",
    ) -> list[dict[str, Any]]:
        """Run MCP & AI Agent Endpoint Security Auditor across /.well-known/mcp.json, Google A2A, OpenAPI & OAuth 2.1."""
        payload = {
            "endpoints": endpoints,
            "checkOpenApi": check_openapi,
            "checkOAuthDiscovery": check_oauth,
            "compactMode": compact_mode,
            "generateFixManifests": generate_fix_manifests,
            "generateExecutiveReport": generate_executive_report,
            "detectChangesSinceLastRun": detect_changes,
            "monitorStoreName": monitor_store_name,
        }
        return self._run_sync(MCP_SECURITY_ACTOR, payload)
