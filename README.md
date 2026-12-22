<div align="center">

<img src="./docs/assets/og-banner.png" alt="Engineer ABZ — AI Search GEO, Email Deliverability & MCP Security Infrastructure" width="100%" style="border-radius: 16px;" />

# AI Search GEO, Email Deliverability & MCP Security Toolkit

[![GitHub Pages](https://img.shields.io/badge/Royal_Web_Hub-4_Free_Interactive_Builders-d4af37?style=for-the-badge&logo=githubpages)](https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/)
[![Apify Store](https://img.shields.io/badge/Apify_Store-3_Live_Actors_(128--256MB)-00a67e?style=for-the-badge&logo=apify)](https://apify.com/engineer_abz)
[![MCP Ready](https://img.shields.io/badge/MCP_Server-mcp.apify.com-38bdf8?style=for-the-badge)](./mcp/server.json)
[![Release](https://img.shields.io/github/v/release/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit?style=for-the-badge&color=6366f1)](https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/ci.yml?style=for-the-badge&label=CI)](./.github/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

**Official Python SDK, CLI, Node.js `npx` CLI, GitHub Action CI Gate, Google Sheets Formulas, LangChain/OpenAI Agent Tools, n8n/Make Blueprints, and 4 Free Client-Side Builders for `@engineer_abz`'s 3 Ultra-Lean Apify Cloud Actors.**

[Launch Royal Web Hub & 4 Free Builders](https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/) · [Apify Store Profile](https://apify.com/engineer_abz) · [MCP Registry Manifest](./mcp/server.json) · [Distribution Playbook](./SUBMISSION_PLAYBOOK.md)

</div>

---

## 3 Live Flagship Apify Cloud Actors (`$0` Proxy · `$0` LLM · `128–256 MB` RAM)

| Flagship Actor | RAM | PPE Price | Core Capabilities | Live Apify Store |
| :--- | :---: | :---: | :--- | :--- |
| **AI Readiness, GEO & `llms.txt` Auditor** (`v1.3`) | `256 MB` | `$0.0025` / URL | 75+ AI bots RFC 9309 + `Content-Signal`, `/llms.txt` link health, Google A2A `agent-card.json`, 25 AEO JSON-LD schemas, sitemap sampling, competitor benchmark, `REPORT.md/html`, drop-in fixes & Slack/Discord diffs | [Open Actor →](https://apify.com/engineer_abz/ai-readiness-geo-auditor) |
| **Email Deliverability, DMARC, SPF & TLS Audit** (`v1.3`) | `128 MB` | `$0.0020` / dom | 142+ inbound MX/SEG & 73+ outbound SPF ESPs, recursive SPF 10-lookup & 255-char splitter, DMARC, 55 DKIM + smart hints, BIMI Tiny-PS SVG, MTA-STS, dangling CNAMEs, optional DNSBL, TLS :443, RDAP & `REPORT.md/html` | [Open Actor →](https://apify.com/engineer_abz/email-deliverability-dns-auditor) |
| **MCP & AI Agent Endpoint Security Auditor** (`v1.0`) | `128 MB` | `$0.0020` / ep | `/.well-known/mcp.json`, Google A2A `agent-card.json`, OpenAPI, OAuth 2.1 RFC 9728/8414, HSTS/CORS wildcard checks, prompt-injection scanner inside tool schemas, copy-paste fix manifests & diff alerts | [Open Actor →](https://apify.com/engineer_abz/mcp-agent-endpoint-auditor) |

---

## Architecture & Ecosystem Funnel

```mermaid
flowchart LR
  U[Developers / Agencies / AI Agents] --> MCP[Claude / Cursor via mcp.apify.com]
  U --> SDK[Python SDK / CLI / Node npx / GitHub Action]
  U --> AUTO[n8n / Make.com / Zapier / Google Sheets]
  MCP & SDK & AUTO --> A1[AI Readiness GEO Auditor - 256MB]
  MCP & SDK & AUTO --> A2[Email Deliverability DNS Auditor - 128MB]
  MCP & SDK & AUTO --> A3[MCP & A2A Security Auditor - 128MB]
  A1 & A2 & A3 --> OUT[0-100 Score + Drop-In Fixes + Slack/Discord + REPORT.md/html]
```

---

## Quickstart (60 Seconds)

### 1. Claude Desktop / Cursor / Windsurf (`mcp.apify.com`)
Copy [`mcp/mcp_config.json`](./mcp/mcp_config.json):
```json
{
  "mcpServers": {
    "apify-engineer-abz-auditors": {
      "url": "https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    }
  }
}
```

### 2. Python SDK & CLI
```bash
pip install git+https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit.git
export APIFY_TOKEN="your_apify_token"

geo-email-audit geo https://apify.com --fix --report --min-score 80
geo-email-audit email apify.com --fix --dnsbl --min-score 85
geo-email-audit mcp https://mcp.apify.com --fix --min-score 70
```

### 3. GitHub Action CI Quality Gate
```yaml
- uses: EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit@v1
  with:
    apify_token: ${{ secrets.APIFY_TOKEN }}
    mode: "geo"          # "geo" | "email" | "mcp"
    targets: "https://yourdomain.com"
    min_score: "80"
    generate_fixes: "true"
```

### 4. Included Integrations & Templates
- **Google Sheets Custom Formulas:** [`integrations/google_sheets.gs`](./integrations/google_sheets.gs) (`=AUDIT_GEO()`, `=AUDIT_EMAIL_DNS()`, `=AUDIT_MCP_ENDPOINT()`)
- **LangChain & OpenAI Agents:** [`integrations/langchain_tools.py`](./integrations/langchain_tools.py) · [`integrations/openai_agents_tools.py`](./integrations/openai_agents_tools.py)
- **Cursor & Claude Code Rules:** [`integrations/cursorrules-snippet.md`](./integrations/cursorrules-snippet.md) · [`integrations/claude-md-snippet.md`](./integrations/claude-md-snippet.md)
- **n8n, Make.com & Zapier:** [`workflows/`](./workflows/)
- **Node.js `npx` CLI Package:** [`packages/npm-cli/`](./packages/npm-cli/)
- **5-Language Quickstarts & Case Studies:** [`examples/`](./examples/) ([GEO 45→98](./examples/case-study-geo-45-to-98.md) · [Email 38→100](./examples/case-study-email-38-to-100.md))

---

## Companion Open-Source Repositories
- [`awesome-ai-crawlers-llms-txt`](https://github.com/EngineerAbdullahBinZafar/awesome-ai-crawlers-llms-txt) — Curated 75+ Global AI Crawlers & `/llms.txt` Spec Guide
- [`awesome-email-deliverability-esp-fingerprints`](https://github.com/EngineerAbdullahBinZafar/awesome-email-deliverability-esp-fingerprints) — 142+ MX/SEG Fingerprints, 73+ Outbound SPF Includes & 55 DKIM Selectors Cheat Sheet
- [`top-saas-ai-readiness-benchmark`](https://github.com/EngineerAbdullahBinZafar/top-saas-ai-readiness-benchmark) — Live Public AI Search (`llms.txt` & Bot Access) & DMARC Benchmark of Top Global SaaS & AI Companies
