# Global Distribution & Directory Submission Playbook ($0 Cost)

Use this checklist to syndicate the live `@engineer_abz` Apify Store suite and GitHub toolkit across external developer directories, registries, and search engines (all $0):

## 1. GitHub Actions Marketplace (1-Click Publish — Zero Fee)
1. Open [Releases → v1.3.0](https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit/releases) → **Edit release**
2. Check **"Publish this Action to the GitHub Marketplace"** (`action.yml` is already validated at root!)
3. Select categories: **Continuous integration** & **Security**, then click **Update release**.

## 2. PyPI & npm Package Publishing ($0)
- **PyPI** (`apify-geo-email-audit-toolkit`):
  ```bash
  pip install build twine
  python -m build
  twine upload dist/*
  ```
- **npm** (`@engineer-abz/geo-email-audit`):
  ```bash
  cd packages/npm-cli
  npm login
  npm publish --access public
  ```

## 3. MCP Registries & Directories (Instant AI Agent Discovery)
Submit `mcp/server.json` and `https://github.com/EngineerAbdullahBinZafar/apify-ai-geo-email-mcp-toolkit`:
- **Official MCP Registry:** `https://registry.modelcontextprotocol.io` (schema-ready `mcp/server.json` included!)
- **Smithery.ai:** `https://smithery.ai/new`
- **Glama.ai MCP Directory:** `https://glama.ai/mcp/servers`
- **PulseMCP:** `https://www.pulsemcp.com/submit`
- **mcp.so:** `https://mcp.so/submit`
- **GitHub `punkpeye/awesome-mcp-servers` & `appcypher/awesome-mcp-servers`:** Open a PR adding our 3 hosted `mcp.apify.com` security/GEO/deliverability tools.

## 4. Automation & Search Indexing ($0)
- **n8n Creator Hub:** Submit `workflows/n8n-ai-readiness-geo-audit-workflow.json` and `workflows/n8n-email-deliverability-bulk-audit-workflow.json` to `https://n8n.io/creators/`.
- **Google Search Console & Bing Webmaster Tools:** Submit `https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/sitemap.xml` for rapid indexing of all 4 landing pages + `/llms.txt`.
- **GitHub Sponsors:** Enable at `https://github.com/sponsors` (`.github/FUNDING.yml` is already configured!).
