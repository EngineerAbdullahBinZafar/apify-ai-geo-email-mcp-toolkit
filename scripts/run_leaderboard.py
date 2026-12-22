#!/usr/bin/env python3
"""Zero-cost live Top-100 AI & SaaS Leaderboard Auditor.

Uses Cloudflare DNS-over-HTTPS (MX, SPF, DMARC, TLS-RPT, MTA-STS) + direct public
HTTPS checks (/robots.txt, /llms.txt) using pure Python stdlib + ThreadPoolExecutor.
Costs $0.00 in Apify credits forever and completes all 100 domains in ~20 seconds.
"""

from __future__ import annotations

import concurrent.futures
import json
import re
import ssl
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
UA = "EngineerABZ-BenchmarkBot/1.3 (+https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/leaderboard/)"
SSL_CTX = ssl.create_default_context()


def doh_query(name: str, qtype: str) -> list[str]:
    url = f"https://cloudflare-dns.com/dns-query?name={urllib.parse.quote(name)}&type={qtype}"
    req = urllib.request.Request(url, headers={"Accept": "application/dns-json", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=8, context=SSL_CTX) as resp:
            payload = json.loads(resp.read().decode("utf-8", errors="replace"))
        answers = payload.get("Answer") or []
        out: list[str] = []
        for ans in answers:
            data = str(ans.get("data", "")).strip()
            if data.startswith('"') and data.endswith('"'):
                data = data[1:-1].replace('" "', "")
            out.append(data)
        return out
    except Exception:
        return []


def http_get_text(url: str, max_bytes: int = 32768) -> tuple[int, str, str]:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/plain, text/markdown, */*;q=0.5"})
    try:
        with urllib.request.urlopen(req, timeout=8, context=SSL_CTX) as resp:
            ct = (resp.headers.get("Content-Type") or "").lower()
            raw = resp.read(max_bytes).decode("utf-8", errors="replace")
            return resp.status, ct, raw
    except urllib.error.HTTPError as exc:
        return exc.code, "", ""
    except Exception:
        return 0, "", ""


def audit_domain(domain: str) -> dict[str, Any]:
    # 1. Email Deliverability DNS via DoH
    mx_recs = doh_query(domain, "MX")
    txt_recs = doh_query(domain, "TXT")
    dmarc_recs = doh_query(f"_dmarc.{domain}", "TXT")
    tlsrpt_recs = doh_query(f"_smtp._tls.{domain}", "TXT")
    mtasts_recs = doh_query(f"_mta-sts.{domain}", "TXT")

    spf_list = [r for r in txt_recs if r.lower().startswith("v=spf1")]
    spf_raw = spf_list[0] if spf_list else ""
    spf_tokens = spf_raw.split()
    lookup_re = re.compile(r"^[+\-~?]?(?:include:|a(?::|/|$)|mx(?::|/|$)|ptr(?::|$)|exists:|redirect=)", re.I)
    spf_lookups = sum(1 for t in spf_tokens if lookup_re.match(t))
    spf_all = next((t.lower() for t in reversed(spf_tokens) if t.lower() in {"-all", "~all", "?all", "+all"}), "missing")

    dmarc_raw = next((r for r in dmarc_recs if r.lower().startswith("v=dmarc1")), "")
    dmarc_pol_m = re.search(r"\bp\s*=\s*(reject|quarantine|none)\b", dmarc_raw, re.I)
    dmarc_pol = dmarc_pol_m.group(1).lower() if dmarc_pol_m else "missing"
    dmarc_rua = "rua=" in dmarc_raw.lower()

    email_score = 0
    if mx_recs:
        email_score += 12
    if len(spf_list) == 1:
        email_score += 15
        if spf_lookups <= 10:
            email_score += 10
        if spf_all == "-all":
            email_score += 10
        elif spf_all == "~all":
            email_score += 7
    if dmarc_raw:
        email_score += 10
        if dmarc_pol == "reject":
            email_score += 20
        elif dmarc_pol == "quarantine":
            email_score += 14
        elif dmarc_pol == "none":
            email_score += 5
        if dmarc_rua:
            email_score += 8
    if any(r.lower().startswith("v=tlsrptv1") for r in tlsrpt_recs):
        email_score += 7
    if any(r.lower().startswith("v=stsv1") for r in mtasts_recs):
        email_score += 8
    email_score = min(100, email_score)

    # 2. AI Search Readiness / GEO via public robots.txt + /llms.txt
    r_code, r_ct, r_body = http_get_text(f"https://{domain}/robots.txt")
    robots_ok = r_code == 200 and "text/html" not in r_ct and not r_body.lstrip().lower().startswith("<!doctype")
    r_lower = r_body.lower() if robots_ok else ""
    has_content_signal = "content-signal:" in r_lower
    has_sitemap = "sitemap:" in r_lower
    blocks_search = bool(
        re.search(r"user-agent:\s*(?:oai-searchbot|perplexitybot|claude-searchbot)\s+disallow:\s*/\s*$", r_lower, re.M)
    )

    l_code, l_ct, l_body = http_get_text(f"https://{domain}/llms.txt")
    llms_ok = (
        l_code == 200
        and "text/html" not in l_ct
        and len(l_body.strip()) > 30
        and not l_body.lstrip().lower().startswith("<!doctype")
        and not l_body.lstrip().lower().startswith("<html")
    )

    geo_score = 35  # baseline reachable HTTPS
    if robots_ok:
        geo_score += 15
    if not blocks_search:
        geo_score += 15
    if has_sitemap:
        geo_score += 10
    if llms_ok:
        geo_score += 20
    if has_content_signal:
        geo_score += 5
    geo_score = min(100, geo_score)

    avg = (geo_score + email_score) / 2
    grade = "A" if avg >= 90 else ("B" if avg >= 80 else ("C" if avg >= 68 else "D"))
    return {
        "domain": domain,
        "geo_score": geo_score,
        "email_score": email_score,
        "combined_score": round(avg, 1),
        "grade": grade,
        "llms_txt": llms_ok,
        "content_signal": has_content_signal,
        "dmarc_policy": dmarc_pol,
        "spf_lookups": spf_lookups,
    }


def main() -> None:
    domains: list[str] = json.loads((DATA_DIR / "top100_domains.json").read_text(encoding="utf-8"))
    results: list[dict[str, Any]] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as pool:
        for rec in pool.map(audit_domain, domains):
            results.append(rec)

    results.sort(key=lambda x: (x["combined_score"], x["geo_score"], x["email_score"]), reverse=True)
    llms_pct = round(100 * sum(1 for r in results if r["llms_txt"]) / max(1, len(results)), 1)
    dmarc_rej_pct = round(100 * sum(1 for r in results if r["dmarc_policy"] == "reject") / max(1, len(results)), 1)
    cs_count = sum(1 for r in results if r["content_signal"])

    out = {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "total_domains": len(results),
        "summary": {
            "llms_txt_adoption_pct": llms_pct,
            "dmarc_reject_pct": dmarc_rej_pct,
            "content_signal_count": cs_count,
            "avg_geo_score": round(sum(r["geo_score"] for r in results) / max(1, len(results)), 1),
            "avg_email_score": round(sum(r["email_score"] for r in results) / max(1, len(results)), 1),
        },
        "results": results,
    }
    (DATA_DIR / "leaderboard.json").write_text(json.dumps(out, indent=2), encoding="utf-8")
    (ROOT / "docs" / "data").mkdir(parents=True, exist_ok=True)
    (ROOT / "docs" / "data" / "leaderboard.json").write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(f"Audited {len(results)} domains: llms.txt={llms_pct}%, DMARC reject={dmarc_rej_pct}%, Content-Signal={cs_count}")


if __name__ == "__main__":
    main()
