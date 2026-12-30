<div align="center">

<img src="./docs/assets/og-banner.png" alt="Engineer Abdullah Bin Zafar — AI Search GEO, Email Deliverability, MCP Security & UK Gov Tenders MCP Server" width="100%" style="border-radius: 16px;" />

# AI Search GEO, Email Deliverability, MCP Security & UK Gov Tenders — MCP Server & Toolkit

<a href="https://glama.ai/mcp/servers/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/badge" alt="AI GEO, Email Deliverability & MCP Security Toolkit MCP server" />
</a>


[![GitHub Pages](https://img.shields.io/badge/Live_Web_Hub-214+_Guides_%26_4_Builders-d4af37?style=for-the-badge&logo=githubpages)](https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/)
[![Apify Store](https://img.shields.io/badge/Apify_Store-4_Live_Actors_(128--256MB)-00a67e?style=for-the-badge&logo=apify)](https://apify.com?fpr=abz)
[![Stdio MCP Server](https://img.shields.io/badge/MCP_Server-stdio_%2B_Docker-38bdf8?style=for-the-badge)](./mcp/server.py)
[![Release](https://img.shields.io/github/v/release/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit?style=for-the-badge&color=6366f1)](https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/ci.yml?style=for-the-badge&label=CI)](./.github/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

**Zero-dependency Python `stdio` Model Context Protocol (MCP) Server ([`mcp/server.py`](./mcp/server.py) + [`Dockerfile`](./Dockerfile)) exposing 4 deterministic Apify-powered cloud tools for Claude Desktop, Cursor, Windsurf, and AI agents—plus Python/Node CLIs, GitHub Action CI Gate, and 214+ live technical guides.**

> **Need a Custom Ultra-Lean Apify Actor or MCP Server Built in 48 Hours?**
> We engineer deterministic `128–256 MB` scrapers, B2B lead pipelines, and MCP servers with zero browser bloat and zero wasted proxy bills. Contact: [abz.king.1.9.2003@gmail.com](mailto:abz.king.1.9.2003@gmail.com?subject=Custom%2048h%20Apify%20Actor%20or%20MCP%20Build) · [Live Hub](https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/)

</div>

---

## Self-Hosted Stdio MCP Server (Runs From Source & Docker)

This repository includes a **complete, zero-dependency Python 3.12 JSON-RPC 2.0 `stdio` MCP server** at [`mcp/server.py`](./mcp/server.py) and a production [`Dockerfile`](./Dockerfile) ready for local execution, Docker containers, and automated MCP directory inspection (Glama, Smithery, MCP Inspector).

### Exposed MCP Tools (`tools/list`)

| MCP Tool Name | Description | Required / Key Inputs |
| :--- | :--- | :--- |
| `audit_ai_readiness_geo` | Audits websites across **75+ AI crawlers** (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`), `/llms.txt` link health, `markdownXray`, WAF/CMS detection, RAG tokens, Google A2A `agent-card.json` & 25 AEO JSON-LD schemas | `urls` (required), `generateFixArtifacts` |
| `audit_email_deliverability` | Verifies individual emails (**12,728+ disposable domains**, typo auto-fix, role-based check) and audits DMARC, recursive SPF 10-lookup, 55 DKIM selectors, PTR/FCrDNS, BIMI Tiny-PS, TLS & RDAP | `domains`, `emails`, `generateFixRecords` |
| `audit_mcp_security` | Scans hosted MCP servers & Google A2A endpoints for **OWASP `MCP01–MCP09`**, rug-pull SHA-256 tool pinning, secret leaks, Unicode injection, CORS/HSTS, OAuth 2.1 PKCE, SARIF & badge SVG | `endpoints` (required), `generateFixManifests` |
| `scrape_uk_gov_tenders` | Extracts live UK public-sector tenders, buyer emails/phones, GBP contract values, deadlines, CPV codes & awarded suppliers from **Contracts Finder** and **Find a Tender Service (FTS)** | `keywords`, `publishedWithinDays`, `maxResults` |

### Run Locally From Source (`stdio`)

Requires Python 3.10+ (zero external `pip` dependencies — pure Python standard library) and an Apify API token (free `$5/mo` credits at [apify.com](https://apify.com?fpr=abz)):

```bash
git clone https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit.git
cd apify-ai-geo-email-mcp-toolkit
export APIFY_TOKEN="your_apify_api_token"
python3 mcp/server.py
```

### Run via Docker (`Dockerfile`)

```bash
docker build -t apify-ai-geo-email-mcp-toolkit .
docker run -i --rm -e APIFY_TOKEN="your_apify_api_token" apify-ai-geo-email-mcp-toolkit
```

### Claude Desktop / Cursor / Windsurf (`stdio` Configuration)

```json
{
  "mcpServers": {
    "apify-ai-geo-email-mcp-toolkit": {
      "command": "python3",
      "args": ["/absolute/path/to/apify-ai-geo-email-mcp-toolkit/mcp/server.py"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

### Alternative: Hosted Streamable HTTP Endpoint (`mcp.apify.com`)

Prefer zero local setup? Connect directly to Apify's hosted MCP gateway using [`mcp/mcp_config.json`](./mcp/mcp_config.json):

```json
{
  "mcpServers": {
    "apify-engineer-abz-auditors": {
      "url": "https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor,engineer_abz/uk-government-tenders-contracts-finder",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    }
  }
}
```

---

## 4 Live Flagship Apify Cloud Actors (`$0` Proxy · `$0` LLM · `128–256 MB` RAM)

| Flagship Actor | RAM | PPE Price | Core Capabilities | Live Apify Store |
| :--- | :---: | :---: | :--- | :--- |
| **llms.txt & AI Search Visibility Checker** (`v1.4.1`) | `256 MB` | `$0.0025` / URL | 75+ AI bots RFC 9309 + `Content-Signal`, `/llms.txt` link health, `markdownXray`, WAF/CMS detection, 50-page sitemap crawl, RAG tokens, competitor SVG charts, `REPORT.html/csv/md` & drop-in fixes | [Open Actor →](https://apify.com/engineer_abz/ai-readiness-geo-auditor?fpr=abz) |
| **Bulk Email Verifier & DMARC/SPF/DKIM Checker** (`v1.4.2`) | `128 MB` | `$0.0020` / item | Individual Email Verifier (**12,728+ disposable domains**, typo fix, role check, `LEADS_CLEANED.csv`), 142+ MX/SEG, 73+ SPF ESPs, 55 DKIM, PTR/FCrDNS, DMARC XML parser, BIND/CSV export & flat CRM mode | [Open Actor →](https://apify.com/engineer_abz/email-deliverability-dns-auditor?fpr=abz) |
| **MCP Server & A2A Security Scanner** (`v1.1.1`) | `128 MB` | `$0.0020` / ep | **OWASP `MCP01–MCP09`**, rug-pull SHA-256 tool pinning, masked secret scanner, Unicode injection, Google A2A `agent-card.json`, OAuth 2.1 PKCE, `SECURITY_BADGE.svg` & SARIF 2.1.0 export | [Open Actor →](https://apify.com/engineer_abz/mcp-agent-endpoint-auditor?fpr=abz) |
| **UK Government Tenders & Contracts Finder Scraper** (`v1.0.3`) | `128 MB` | `$0.01` / lead | Official UK **Contracts Finder** + **Find a Tender Service (FTS)** OCDS leads: buyer emails/phones, GBP values, deadlines, CPV codes, SME flags, awarded suppliers, daily diff monitor & `OPPORTUNITIES.csv` | [Open Actor →](https://apify.com/engineer_abz/uk-government-tenders-contracts-finder?fpr=abz) |

---

## Python CLI, GitHub Action CI & Included Integrations

### Python SDK & CLI
```bash
pip install git+https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit.git
export APIFY_TOKEN="your_apify_token"

geo-email-audit geo https://apify.com --fix --report --min-score 80
geo-email-audit email apify.com --fix --dnsbl --min-score 85
geo-email-audit mcp https://mcp.apify.com --fix --min-score 70
```

### GitHub Action CI Quality Gate
```yaml
- uses: EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit@v1.4.0
  with:
    apify_token: ${{ secrets.APIFY_TOKEN }}
    mode: "geo"          # "geo" | "email" | "mcp"
    targets: "https://yourdomain.com"
    min_score: "80"
    generate_fixes: "true"
```

### Included Integrations & Resources
- **Live Web Hub & Top-100 Leaderboard (214+ Pages):** [engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit](https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/)
- **Google Sheets Custom Formulas:** [`integrations/google_sheets.gs`](./integrations/google_sheets.gs)
- **LangChain & OpenAI Agents:** [`integrations/langchain_tools.py`](./integrations/langchain_tools.py) · [`integrations/openai_agents_tools.py`](./integrations/openai_agents_tools.py)
- **n8n, Make.com & Zapier Workflows:** [`workflows/`](./workflows/) · **Node.js `npx` CLI:** [`packages/npm-cli/`](./packages/npm-cli/)
- **Official MCP Registry Manifest:** [`server.json`](./server.json)

---

*Engineered by **Engineer Abdullah Bin Zafar (`@engineer_abz`)** · MIT License. Affiliate notice: Apify `?fpr=abz` links may earn a referral commission at zero extra cost to you.*
