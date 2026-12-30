#!/usr/bin/env python3
"""Zero-dependency stdio MCP Server for Engineer Abdullah Bin Zafar's Apify Cloud Suite.

Exposes 8 cohesive, single-responsibility MCP tools over JSON-RPC 2.0 stdio:
- audit_ai_readiness_geo      (AI search readiness, 75+ bots, /llms.txt, A2A, JSON-LD)
- audit_email_deliverability  (DMARC, recursive SPF 10-lookup, 55 DKIM, BIMI, TLS, RDAP)
- verify_email_addresses      (Syntax, MX, catch-all, role check, 12,728 disposable DB)
- audit_mcp_security          (OWASP MCP01-09, rug-pull SHA-256 pinning, OAuth 2.1, SARIF)
- scrape_uk_gov_tenders       (UK Contracts Finder & Find a Tender Service OCDS feeds)
- list_audit_runs             (Lifecycle: list historical Apify runs without re-running)
- get_audit_run_results       (Lifecycle: retrieve stored dataset items from a past run)
- generate_security_baseline  (Local $0 helper: starter /llms.txt, robots.txt & DMARC)
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

PROTOCOL_VERSION = "2024-11-05"
SERVER_INFO = {
    "name": "apify-ai-geo-email-mcp-toolkit",
    "version": "1.5.0",
}

ACTOR_MAP: dict[str, str] = {
    "ai_readiness_geo": "engineer_abz~ai-readiness-geo-auditor",
    "email_deliverability": "engineer_abz~email-deliverability-dns-auditor",
    "mcp_security": "engineer_abz~mcp-agent-endpoint-auditor",
    "uk_gov_tenders": "engineer_abz~uk-government-tenders-contracts-finder",
}

TOOLS: list[dict[str, Any]] = [
    {
        "name": "audit_ai_readiness_geo",
        "title": "Audit AI Search & GEO Readiness",
        "description": (
            "Audits public website URLs for AI search visibility and returns structured JSON scores "
            "covering 75+ AI crawlers (GPTBot, ClaudeBot, PerplexityBot), /llms.txt link health, "
            "WAF/CMS blockers, RAG token density, Google A2A agent-card.json, and 25 JSON-LD schemas. "
            "Use when evaluating whether ChatGPT, Claude, Gemini, or Perplexity can crawl and cite a site. "
            "Do NOT use for email DNS checks (use audit_email_deliverability) or MCP security scans (use audit_mcp_security). "
            "Read-only HTTP audit via Apify REST API; requires APIFY_TOKEN and consumes Apify compute/PPE credits ($0.0025/URL). Timeout: 120s."
        ),
        "annotations": {
            "title": "Audit AI Search & GEO Readiness",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "urls": {
                    "type": "array",
                    "items": {"type": "string", "format": "uri"},
                    "minItems": 1,
                    "maxItems": 25,
                    "description": "One or more public HTTPS website URLs to audit (e.g., ['https://example.com']). Include scheme.",
                },
                "generateFixArtifacts": {
                    "type": "boolean",
                    "default": True,
                    "description": "When true, includes drop-in /llms.txt, robots.txt, and JSON-LD remediation snippets in the output.",
                },
                "minScoreThreshold": {
                    "type": "integer",
                    "minimum": 0,
                    "maximum": 100,
                    "default": 70,
                    "description": "Optional CI quality-gate target score (0-100) used to flag URLs needing remediation.",
                },
            },
            "required": ["urls"],
            "additionalProperties": False,
        },
    },
    {
        "name": "audit_email_deliverability",
        "title": "Audit Domain Email DNS & Deliverability",
        "description": (
            "Audits domain-level email authentication and security DNS records, returning JSON grades and remediation records "
            "for DMARC, recursive SPF 10-lookup flattening, 55 DKIM selectors, 142+ MX/ESP fingerprints, BIMI SVG Tiny-PS, "
            "MTA-STS, TLS :443, and RDAP expiry. "
            "Use when diagnosing domain spoofing risk, spam-folder delivery issues, or SPF/DMARC misconfigurations. "
            "Do NOT use for checking individual recipient mailboxes (use verify_email_addresses) or website AI crawlers (use audit_ai_readiness_geo). "
            "Read-only DNS/TLS audit via Apify REST API; requires APIFY_TOKEN ($0.0020/domain). Timeout: 120s."
        ),
        "annotations": {
            "title": "Audit Domain Email DNS & Deliverability",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "domains": {
                    "type": "array",
                    "items": {"type": "string"},
                    "minItems": 1,
                    "maxItems": 50,
                    "description": "Bare domain names without protocol or path (e.g., ['example.com', 'stripe.com']).",
                },
                "generateFixRecords": {
                    "type": "boolean",
                    "default": True,
                    "description": "When true, returns copy-pasteable flattened SPF and hardened DMARC TXT records.",
                },
            },
            "required": ["domains"],
            "additionalProperties": False,
        },
    },
    {
        "name": "verify_email_addresses",
        "title": "Verify Individual Email Addresses",
        "description": (
            "Validates individual or bulk email addresses and returns structured JSON risk verdicts covering RFC syntax, "
            "live MX resolution, catch-all detection, role-based prefix checks, typo auto-correction, and matching against "
            "12,728+ disposable/throwaway email domains. "
            "Use when cleaning signup lists, lead sheets, or verifying contact emails before outreach. "
            "Do NOT use for full domain DMARC/SPF/DKIM/BIMI audits (use audit_email_deliverability). "
            "Read-only verification via Apify REST API; requires APIFY_TOKEN ($0.0020/email). Never sends test emails. Timeout: 120s."
        ),
        "annotations": {
            "title": "Verify Individual Email Addresses",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "emails": {
                    "type": "array",
                    "items": {"type": "string"},
                    "minItems": 1,
                    "maxItems": 100,
                    "description": "Email addresses to verify (e.g., ['founder@example.com', 'test@mailinator.com']).",
                },
                "generateFixRecords": {
                    "type": "boolean",
                    "default": False,
                    "description": "Set true only if you also want domain-level DNS fix recommendations returned alongside verdicts.",
                },
            },
            "required": ["emails"],
            "additionalProperties": False,
        },
    },
    {
        "name": "audit_mcp_security",
        "title": "Audit MCP & A2A Endpoint Security",
        "description": (
            "Scans hosted MCP servers and Google A2A agent endpoints for OWASP MCP01-MCP09 risks, returning structured JSON "
            "findings, SHA-256 tool-definition rug-pull hashes, prompt-injection/Unicode poisoning checks, secret leaks, "
            "CORS/HSTS posture, OAuth 2.1 RFC 9728/8414 discovery, and optional SARIF 2.1.0 security reports. "
            "Use when vetting an MCP or A2A endpoint before connecting AI agents in production or CI. "
            "Do NOT use for general website SEO/GEO checks (use audit_ai_readiness_geo). "
            "Read-only non-intrusive HTTP scan via Apify REST API; requires APIFY_TOKEN ($0.0020/endpoint). Timeout: 120s."
        ),
        "annotations": {
            "title": "Audit MCP & A2A Endpoint Security",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "endpoints": {
                    "type": "array",
                    "items": {"type": "string", "format": "uri"},
                    "minItems": 1,
                    "maxItems": 20,
                    "description": "Public HTTPS MCP server or A2A agent base URLs (e.g., ['https://api.example.com/mcp']).",
                },
                "generateFixManifests": {
                    "type": "boolean",
                    "default": True,
                    "description": "When true, emits hardened /.well-known/mcp.json, security headers, and badge SVG snippets.",
                },
                "outputFormat": {
                    "type": "string",
                    "enum": ["json", "sarif"],
                    "default": "json",
                    "description": "Preferred report view: 'json' for full agent findings or 'sarif' for GitHub Code Scanning compatibility.",
                },
            },
            "required": ["endpoints"],
            "additionalProperties": False,
        },
    },
    {
        "name": "scrape_uk_gov_tenders",
        "title": "Scrape UK Government OCDS Tenders",
        "description": (
            "Extracts live UK public-sector procurement tenders from official Contracts Finder and Find a Tender Service (FTS) "
            "OCDS APIs, returning JSON lead records with buyer organization, contact emails/phones, GBP contract values, "
            "submission deadlines, CPV codes, and awarded supplier metadata. "
            "Use when sourcing B2G contracts, public-sector RFPs, or competitive UK tender intelligence. "
            "Do NOT use for website, email, or MCP security auditing. "
            "Read-only public API aggregation via Apify REST API; requires APIFY_TOKEN ($0.01/lead). Timeout: 120s."
        ),
        "annotations": {
            "title": "Scrape UK Government OCDS Tenders",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "keywords": {
                    "type": "array",
                    "items": {"type": "string"},
                    "minItems": 1,
                    "maxItems": 10,
                    "description": "Search terms to match tender titles and descriptions (e.g., ['cybersecurity', 'cloud migration']).",
                },
                "publishedWithinDays": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 365,
                    "default": 14,
                    "description": "Lookback window in days from today for published notices (1-365).",
                },
                "maxResults": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 500,
                    "default": 25,
                    "description": "Maximum number of tender records to return (1-500). Lower values reduce Apify cost.",
                },
            },
            "required": ["keywords"],
            "additionalProperties": False,
        },
    },
    {
        "name": "list_audit_runs",
        "title": "List Historical Audit Runs",
        "description": (
            "Lists recent historical Apify execution runs for any tool in this suite, returning run IDs, statuses, "
            "timestamps, and defaultDatasetId values. "
            "Use when checking past audit history or finding a datasetId to pass to get_audit_run_results without paying to re-run an audit. "
            "Do NOT use to start a new audit. "
            "Read-only metadata lookup via Apify REST API; requires APIFY_TOKEN and does NOT start an Actor or incur compute charges."
        ),
        "annotations": {
            "title": "List Historical Audit Runs",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "actorKey": {
                    "type": "string",
                    "enum": ["ai_readiness_geo", "email_deliverability", "mcp_security", "uk_gov_tenders"],
                    "description": "Which toolkit Actor's run history to list.",
                },
                "limit": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 50,
                    "default": 10,
                    "description": "Maximum number of recent runs to return (1-50).",
                },
            },
            "required": ["actorKey"],
            "additionalProperties": False,
        },
    },
    {
        "name": "get_audit_run_results",
        "title": "Get Stored Audit Run Results",
        "description": (
            "Retrieves stored JSON dataset items from a previously completed audit or tender run using its datasetId "
            "(obtained from list_audit_runs). "
            "Use when re-reading, summarizing, or comparing historical audit results without paying for a duplicate run. "
            "Do NOT use for running live scans. "
            "Read-only dataset fetch via Apify REST API; requires APIFY_TOKEN and incurs zero Actor compute charges."
        ),
        "annotations": {
            "title": "Get Stored Audit Run Results",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": True,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "datasetId": {
                    "type": "string",
                    "minLength": 5,
                    "description": "Apify defaultDatasetId returned by list_audit_runs (e.g., 'abc123XYZ').",
                },
                "limit": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 500,
                    "default": 50,
                    "description": "Maximum number of dataset items to return (1-500).",
                },
            },
            "required": ["datasetId"],
            "additionalProperties": False,
        },
    },
    {
        "name": "generate_security_baseline",
        "title": "Generate Local GEO & DMARC Baseline",
        "description": (
            "Generates deterministic, ready-to-deploy starter templates locally for /llms.txt, AI-aware robots.txt, "
            "and a hardened DMARC TXT record for a given domain. "
            "Use when bootstrapping a brand-new site's AI readiness and email security baseline before running a live cloud audit. "
            "Do NOT use to verify live DNS records or crawl a real website (use audit_ai_readiness_geo or audit_email_deliverability). "
            "100% local, offline, zero-cost helper — requires NO APIFY_TOKEN and makes zero network requests."
        ),
        "annotations": {
            "title": "Generate Local GEO & DMARC Baseline",
            "readOnlyHint": True,
            "destructiveHint": False,
            "idempotentHint": True,
            "openWorldHint": False,
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "domain": {
                    "type": "string",
                    "minLength": 3,
                    "description": "Bare domain name (e.g., 'example.com') without https:// or trailing slash.",
                },
                "brandName": {
                    "type": "string",
                    "description": "Human-readable brand or organization name for the /llms.txt header.",
                },
                "dmarcPolicy": {
                    "type": "string",
                    "enum": ["none", "quarantine", "reject"],
                    "default": "quarantine",
                    "description": "DMARC policy posture: start with 'none' for monitoring, 'quarantine' for staging, or 'reject' for strict enforcement.",
                },
            },
            "required": ["domain"],
            "additionalProperties": False,
        },
    },
]


def _get_token() -> str:
    token = os.environ.get("APIFY_TOKEN", "").strip()
    if not token:
        raise RuntimeError(
            "APIFY_TOKEN environment variable is required for cloud tools. "
            "Create a free token at https://apify.com and pass it via env. "
            "For offline templates without a token, use generate_security_baseline."
        )
    return token


def _http_json(url: str, method: str = "GET", payload: dict[str, Any] | None = None, timeout: int = 130) -> Any:
    token = _get_token()
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _dispatch_tool(name: str, args: dict[str, Any]) -> Any:
    if name == "audit_ai_readiness_geo":
        return _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP['ai_readiness_geo']}/run-sync-get-dataset-items?timeout=120",
            method="POST",
            payload=args,
        )
    if name == "audit_email_deliverability":
        return _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP['email_deliverability']}/run-sync-get-dataset-items?timeout=120",
            method="POST",
            payload=args,
        )
    if name == "verify_email_addresses":
        return _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP['email_deliverability']}/run-sync-get-dataset-items?timeout=120",
            method="POST",
            payload=args,
        )
    if name == "audit_mcp_security":
        return _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP['mcp_security']}/run-sync-get-dataset-items?timeout=120",
            method="POST",
            payload=args,
        )
    if name == "scrape_uk_gov_tenders":
        return _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP['uk_gov_tenders']}/run-sync-get-dataset-items?timeout=120",
            method="POST",
            payload=args,
        )
    if name == "list_audit_runs":
        actor_key = str(args.get("actorKey", "")).strip()
        if actor_key not in ACTOR_MAP:
            raise ValueError(f"Unknown actorKey: {actor_key!r}. Choose one of {list(ACTOR_MAP.keys())}.")
        limit = max(1, min(50, int(args.get("limit", 10))))
        raw = _http_json(
            f"https://api.apify.com/v2/acts/{ACTOR_MAP[actor_key]}/runs?limit={limit}&desc=true",
            method="GET",
            timeout=30,
        )
        items = (raw.get("data") or {}).get("items") or []
        return [
            {
                "runId": r.get("id"),
                "status": r.get("status"),
                "startedAt": r.get("startedAt"),
                "finishedAt": r.get("finishedAt"),
                "defaultDatasetId": r.get("defaultDatasetId"),
            }
            for r in items
        ]
    if name == "get_audit_run_results":
        dataset_id = urllib.parse.quote(str(args.get("datasetId", "")).strip(), safe="")
        if len(dataset_id) < 5:
            raise ValueError("datasetId must be at least 5 characters.")
        limit = max(1, min(500, int(args.get("limit", 50))))
        return _http_json(
            f"https://api.apify.com/v2/datasets/{dataset_id}/items?limit={limit}&clean=true",
            method="GET",
            timeout=30,
        )
    if name == "generate_security_baseline":
        domain = str(args.get("domain", "")).strip().lower().removeprefix("https://").removeprefix("http://").strip("/")
        if not domain or "." not in domain:
            raise ValueError("Provide a valid bare domain name (e.g., 'example.com').")
        brand = str(args.get("brandName") or domain).strip()
        policy = str(args.get("dmarcPolicy") or "quarantine").strip().lower()
        if policy not in {"none", "quarantine", "reject"}:
            raise ValueError("dmarcPolicy must be 'none', 'quarantine', or 'reject'.")
        return {
            "domain": domain,
            "llmsTxt": (
                f"# {brand}\n\n"
                f"> Official AI discovery index for https://{domain}\n\n"
                f"## Documentation\n- [Home](https://{domain}/)\n"
                f"- [Sitemap](https://{domain}/sitemap.xml)\n"
            ),
            "robotsTxt": (
                "User-agent: GPTBot\nAllow: /\n\n"
                "User-agent: OAI-SearchBot\nAllow: /\n\n"
                "User-agent: ClaudeBot\nAllow: /\n\n"
                "User-agent: PerplexityBot\nAllow: /\n\n"
                "User-agent: Google-Extended\nAllow: /\n\n"
                f"Sitemap: https://{domain}/sitemap.xml\n"
            ),
            "dmarcRecord": {
                "host": f"_dmarc.{domain}",
                "type": "TXT",
                "value": f"v=DMARC1; p={policy}; sp={policy}; rua=mailto:dmarc@{domain}; adkim=s; aspf=s; pct=100",
            },
        }
    raise KeyError(f"Unknown tool: {name}")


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
    if method == "ping":
        return {"jsonrpc": "2.0", "id": req_id, "result": {}}
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": TOOLS}}
    if method == "tools/call":
        name = str(params.get("name", ""))
        args = params.get("arguments") or {}
        if not any(t["name"] == name for t in TOOLS):
            return {"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": f"Unknown tool: {name}"}}
        try:
            result = _dispatch_tool(name, args)
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {"content": [{"type": "text", "text": json.dumps(result, indent=2)}]},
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
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}}) + "\n")
            sys.stdout.flush()
            continue
        resp = handle_request(msg)
        if resp is not None:
            sys.stdout.write(json.dumps(resp) + "\n")
            sys.stdout.flush()


if __name__ == "__main__":
    main()
