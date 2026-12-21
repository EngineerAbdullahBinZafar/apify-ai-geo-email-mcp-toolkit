# Contributing to `apify-ai-geo-email-mcp-toolkit`

Thank you for contributing! We welcome PRs for:
- New **n8n**, **Make.com**, **Zapier**, **LangChain**, **CrewAI**, and **Google Sheets** templates
- Additional language quickstarts (Rust, Ruby, C#, Java)
- Community requests for new AI crawlers, ESP fingerprints, DKIM selectors, or MCP manifest checks (use the Issue Template!)

## Local Setup
```bash
pip install -e .
geo-email-audit --help
node --check packages/npm-cli/bin/geo-email-audit.mjs
```
Never commit real `APIFY_TOKEN` values in examples, tests, or workflow JSONs.
