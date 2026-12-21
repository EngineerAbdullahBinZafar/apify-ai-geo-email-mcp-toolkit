"""CLI & CI/CD Gate runner for AI Readiness (GEO), Email Deliverability, and MCP Security Apify Actors."""

from __future__ import annotations

import argparse
import json
import sys

from .client import ApifyAuditClient


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="geo-email-audit",
        description="Audit websites for AI Search Readiness (75+ AI bots), domains for Email Deliverability (SPF/DMARC/DKIM/TLS), or MCP/A2A agent endpoints.",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    geo_p = sub.add_parser("geo", help="Audit website URLs for AI Search Readiness, GEO & llms.txt")
    geo_p.add_argument("urls", nargs="+", help="One or more URLs or domains to audit")
    geo_p.add_argument("--fix", action="store_true", help="Generate drop-in llms.txt, robots.txt, JSON-LD, A2A & TDM fixes")
    geo_p.add_argument("--monitor", action="store_true", help="Enable KVS change-detection diff + Slack/Discord payloads")
    geo_p.add_argument("--report", action="store_true", help="Save white-label REPORT.md & REPORT.html in Apify KVS")
    geo_p.add_argument("--min-score", type=int, default=0, help="Exit non-zero if any URL scores below threshold (CI gate)")

    dns_p = sub.add_parser("email", help="Audit domains for Email Deliverability, SPF, DMARC, 55 DKIM & TLS")
    dns_p.add_argument("domains", nargs="+", help="One or more domains, URLs, or emails to audit")
    dns_p.add_argument("--fix", action="store_true", help="Generate flattened SPF + 255-char chunks, DMARC, DKIM hint & MTA-STS")
    dns_p.add_argument("--monitor", action="store_true", help="Enable KVS change-detection diff + Slack/Discord payloads")
    dns_p.add_argument("--dnsbl", action="store_true", help="Include public DNSBL reputation check (Spamhaus/URIBL/SURBL)")
    dns_p.add_argument("--report", action="store_true", help="Save white-label REPORT.md & REPORT.html in Apify KVS")
    dns_p.add_argument("--min-score", type=int, default=0, help="Exit non-zero if any domain scores below threshold (CI gate)")

    mcp_p = sub.add_parser("mcp", help="Audit MCP servers, Google A2A agent cards, OpenAPI & OAuth 2.1 endpoints")
    mcp_p.add_argument("endpoints", nargs="+", help="One or more MCP or AI agent endpoint URLs")
    mcp_p.add_argument("--fix", action="store_true", help="Generate copy-paste mcp.json, agent-card.json & security headers")
    mcp_p.add_argument("--monitor", action="store_true", help="Enable KVS change-detection diff + Slack/Discord payloads")
    mcp_p.add_argument("--report", action="store_true", help="Save white-label REPORT.md & REPORT.html in Apify KVS")
    mcp_p.add_argument("--min-score", type=int, default=0, help="Exit non-zero if any endpoint scores below threshold (CI gate)")

    args = parser.parse_args()
    client = ApifyAuditClient()

    if args.command == "geo":
        items = client.audit_websites_geo(
            args.urls,
            generate_fix_artifacts=args.fix,
            detect_changes=args.monitor,
            generate_executive_report=args.report,
        )
    elif args.command == "email":
        items = client.audit_domains_deliverability(
            args.domains,
            include_dnsbl_check=args.dnsbl,
            generate_fix_records=args.fix,
            detect_changes=args.monitor,
            generate_executive_report=args.report,
        )
    else:
        items = client.audit_mcp_endpoints(
            args.endpoints,
            generate_fix_manifests=args.fix,
            detect_changes=args.monitor,
            generate_executive_report=args.report,
        )

    print(json.dumps(items, indent=2))
    if args.min_score > 0 and any(int(i.get("overallScore", 0)) < args.min_score for i in items):
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
