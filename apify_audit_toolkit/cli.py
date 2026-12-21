"""CLI & CI/CD Gate runner for AI Readiness (GEO) and Email Deliverability Apify Actors."""

from __future__ import annotations

import argparse
import json
import sys

from .client import ApifyAuditClient


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="geo-email-audit",
        description="Audit websites for AI Search Readiness (75+ AI bots, llms.txt, AEO) or domains for Email Deliverability (SPF/DMARC/DKIM/TLS).",
    )
    sub = parser.add_subparsers(dest="command", required=True)

    geo_p = sub.add_parser("geo", help="Audit website URLs for AI Search Readiness, GEO & llms.txt")
    geo_p.add_argument("urls", nargs="+", help="One or more URLs or domains to audit")
    geo_p.add_argument("--fix", action="store_true", help="Auto-generate drop-in llms.txt, robots.txt & JSON-LD fixes")
    geo_p.add_argument("--monitor", action="store_true", help="Enable change-detection diff against previous run")
    geo_p.add_argument("--min-score", type=int, default=0, help="Exit non-zero if any URL scores below threshold (CI gate)")

    dns_p = sub.add_parser("email", help="Audit domains for Email Deliverability, SPF, DMARC, 55 DKIM & TLS")
    dns_p.add_argument("domains", nargs="+", help="One or more domains, URLs, or emails to audit")
    dns_p.add_argument("--fix", action="store_true", help="Auto-generate flattened SPF, DMARC, TLS-RPT & MTA-STS DNS records")
    dns_p.add_argument("--monitor", action="store_true", help="Enable change-detection diff against previous run")
    dns_p.add_argument("--min-score", type=int, default=0, help="Exit non-zero if any domain scores below threshold (CI gate)")

    args = parser.parse_args()
    client = ApifyAuditClient()

    if args.command == "geo":
        items = client.audit_websites_geo(
            args.urls,
            generate_fix_artifacts=args.fix,
            detect_changes=args.monitor,
        )
        print(json.dumps(items, indent=2))
        if args.min_score > 0 and any(int(i.get("overallScore", 0)) < args.min_score for i in items):
            return 2
        return 0

    items = client.audit_domains_deliverability(
        args.domains,
        generate_fix_records=args.fix,
        detect_changes=args.monitor,
    )
    print(json.dumps(items, indent=2))
    if args.min_score > 0 and any(int(i.get("overallScore", 0)) < args.min_score for i in items):
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
