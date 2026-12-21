"""Thin, zero-dependency-bloat HTTP client for @engineer_abz Apify Cloud Actors."""

from __future__ import annotations

import os
from typing import Any

import httpx

AI_GEO_ACTOR = "engineer_abz~ai-readiness-geo-auditor"
EMAIL_DNS_ACTOR = "engineer_abz~email-deliverability-dns-auditor"
APIFY_API_BASE = "https://api.apify.com/v2"


class ApifyAuditClient:
    """Client for AI Search Readiness (GEO/llms.txt) and Email Deliverability (SPF/DMARC/TLS) Actors."""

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

    def audit_websites_geo(
        self,
        urls: list[str],
        *,
        generate_fix_artifacts: bool = True,
        detect_changes: bool = False,
        compact_mode: bool = True,
        monitor_store_name: str = "ai-readiness-monitor-state",
    ) -> list[dict[str, Any]]:
        """Run AI Readiness, GEO & llms.txt Auditor across 75+ global AI crawlers & 25 AEO schemas."""
        payload = {
            "urls": urls,
            "checkLlmsTxt": True,
            "checkWellKnownAndSitemap": True,
            "compactMode": compact_mode,
            "generateFixArtifacts": generate_fix_artifacts,
            "detectChangesSinceLastRun": detect_changes,
            "monitorStoreName": monitor_store_name,
        }
        with httpx.Client(base_url=APIFY_API_BASE, headers=self._headers(), timeout=self._timeout) as client:
            resp = client.post(f"/acts/{AI_GEO_ACTOR}/run-sync-get-dataset-items", json=payload)
            resp.raise_for_status()
            data = resp.json()
            return data if isinstance(data, list) else []

    def audit_domains_deliverability(
        self,
        domains: list[str],
        *,
        custom_dkim_selectors: list[str] | None = None,
        generate_fix_records: bool = True,
        detect_changes: bool = False,
        include_tls_check: bool = True,
        include_rdap: bool = True,
        compact_mode: bool = True,
        monitor_store_name: str = "email-deliverability-monitor-state",
    ) -> list[dict[str, Any]]:
        """Run Email Deliverability, DMARC, SPF (10-lookup check), 55-DKIM & TLS DNS Auditor."""
        payload = {
            "domains": domains,
            "customDkimSelectors": custom_dkim_selectors or [],
            "includeTlsCheck": include_tls_check,
            "includeRdap": include_rdap,
            "compactMode": compact_mode,
            "generateFixRecords": generate_fix_records,
            "detectChangesSinceLastRun": detect_changes,
            "monitorStoreName": monitor_store_name,
        }
        with httpx.Client(base_url=APIFY_API_BASE, headers=self._headers(), timeout=self._timeout) as client:
            resp = client.post(f"/acts/{EMAIL_DNS_ACTOR}/run-sync-get-dataset-items", json=payload)
            resp.raise_for_status()
            data = resp.json()
            return data if isinstance(data, list) else []
