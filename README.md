# AI Search Readiness (GEO / `llms.txt` / 75+ AI Bots) & Email Deliverability (SPF / DMARC / 55 DKIM) — Official MCP, SDK, CLI & CI/CD Suite

[![Apify Store — AI Readiness & GEO Auditor](https://img.shields.io/badge/Apify_Store-AI_Readiness_%26_GEO_Auditor-00C853?style=for-the-badge)](https://apify.com/engineer_abz/ai-readiness-geo-auditor)
[![Apify Store — Email Deliverability & DNS Auditor](https://img.shields.io/badge/Apify_Store-Email_Deliverability_%26_DNS_Auditor-2962FF?style=for-the-badge)](https://apify.com/engineer_abz/email-deliverability-dns-auditor)
[![MCP Ready](https://img.shields.io/badge/MCP-Claude_%7C_Cursor_%7C_VS_Code_%7C_Windsurf-7C4DFF?style=for-the-badge)](https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor)

Official Python SDK, CLI, GitHub Action CI/CD Gate, Model Context Protocol (**MCP**) configurations, and **n8n** automation templates for two ultra-fast, deterministic cloud auditing engines on the Apify Store by **Engineer Abdullah Bin Zafar (`@engineer_abz`)**:

1. **[AI Readiness, GEO & `llms.txt` Auditor (`75+` Global AI Bots)](https://apify.com/engineer_abz/ai-readiness-geo-auditor)** — Audit how ChatGPT (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`), Claude (`ClaudeBot`, `Claude-SearchBot`, `Claude-User`), Perplexity, Gemini, DeepSeek, Grok, Mistral, Apple Intelligence, Firecrawl, Jina, Exa, and 60+ more AI crawlers & agents access, parse, and cite your website (`256 MB` RAM, `$0.0025/URL`). Auto-generates drop-in **`/llms.txt`**, **`robots.txt`**, and **`JSON-LD`** fix files + **scheduled change-monitoring diffs**.
2. **[Email Deliverability, DMARC, SPF & TLS DNS Audit (`140+` ESPs & `55` DKIM)](https://apify.com/engineer_abz/email-deliverability-dns-auditor)** — Bulk-audit up to 500 domains per run on `128 MB` RAM (`$0.0020/domain`) across **142+ inbound MX/ESP & SEG fingerprints**, **73+ outbound SPF SaaS ESPs**, **recursive RFC 7208 SPF 10-lookup counting**, **DMARC**, **55 built-in DKIM selectors** (RSA/Ed25519 bit-length checks), **BIMI**, **MTA-STS**, **TLS-RPT**, **65+ NS providers**, **DNSSEC**, **SSL/TLS `:443` expiry**, and **RDAP age** — plus auto-generated **flattened `v=spf1` & hardened `_dmarc` DNS records** and **change monitoring**.

---

## 1. Connect to Claude Desktop, Cursor, Windsurf & VS Code (MCP)

Drop [`mcp/mcp_config.json`](./mcp/mcp_config.json) into your `claude_desktop_config.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "apify-geo-and-email-auditors": {
      "url": "https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

> **Free Credits Included:** Every free Apify account receives **$5/month in free usage credits**, enough to audit **2,000+ URLs or 2,500+ domains every month for $0**.

### Copy-Paste Prompts for Your AI Agent
- **GEO + `llms.txt` Fix Pack:** *"Audit `https://yourdomain.com` with `engineer_abz/ai-readiness-geo-auditor` (`generateFixArtifacts: true`) and give me the blocked AI bots plus ready-to-upload `/llms.txt` and `robots.txt`."*
- **SPF Flattening & DMARC Hardening:** *"Audit `yourdomain.com` with `engineer_abz/email-deliverability-dns-auditor` (`generateFixRecords: true`) and output the flattened `v=spf1` and `_dmarc` TXT records."*

---

## 2. Python SDK & CLI Quickstart

```bash
pip install .
export APIFY_TOKEN="apify_api_..."

# Audit AI Search Readiness + generate drop-in /llms.txt, robots.txt & JSON-LD
geo-email-audit geo https://apify.com --fix --min-score 80

# Audit Email Deliverability + generate flattened SPF & DMARC TXT records
geo-email-audit email apify.com --fix --min-score 80
```

```python
from apify_audit_toolkit import ApifyAuditClient

client = ApifyAuditClient()
geo_report = client.audit_websites_geo(["https://example.com"], generate_fix_artifacts=True)
dns_report = client.audit_domains_deliverability(["example.com"], generate_fix_records=True)
```

---

## 3. GitHub Action CI/CD Quality Gate

Prevent deployments from accidentally blocking AI search bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) or breaking SPF (`>10` DNS lookups):

```yaml
name: AI Search & Email Security Gate
on:
  schedule:
    - cron: "0 8 * * *"
  workflow_dispatch:

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit@main
        with:
          apify_token: ${{ secrets.APIFY_TOKEN }}
          mode: geo
          targets: "https://yourdomain.com"
          min_score: "80"
```

---

## 4. Ready-to-Import n8n Automation Workflows

- `workflows/n8n-ai-readiness-geo-audit-workflow.json` — Daily scheduled GEO & `llms.txt` regression alert workflow.
- `workflows/n8n-email-deliverability-bulk-audit-workflow.json` — Daily cold-email & domain DMARC/SPF monitoring workflow.

---

## Author & Enterprise Custom Integrations

Built by **Engineer Abdullah Bin Zafar** ([GitHub](https://github.com/EngineerAbdullahBinZafar) · [Apify Store `@engineer_abz`](https://apify.com/engineer_abz)).
