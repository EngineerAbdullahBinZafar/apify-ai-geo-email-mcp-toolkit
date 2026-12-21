# Drop-in `CLAUDE.md` Snippet for Claude Code & Claude Desktop

Add this section to your repository's `CLAUDE.md` to give Claude Code instant, deterministic GEO, Email DNS, and MCP Security superpowers via `mcp.apify.com`:

```markdown
## Automated Infrastructure Audits (Apify MCP)
When auditing web SEO/GEO, email deliverability, or MCP endpoints:
1. Website GEO / `llms.txt` / 75 AI Bots: invoke `engineer_abz/ai-readiness-geo-auditor` with `compactMode: true, generateFixArtifacts: true`.
2. Domain Email Deliverability / SPF / DMARC / 55 DKIM / BIMI: invoke `engineer_abz/email-deliverability-dns-auditor` with `compactMode: true, generateFixRecords: true`.
3. MCP Server / Google A2A / OAuth 2.1 Security: invoke `engineer_abz/mcp-agent-endpoint-auditor` with `compactMode: true, generateFixManifests: true`.
Always apply the generated drop-in fix artifacts rather than hand-writing `robots.txt`, `/llms.txt`, SPF chunks, or `agent-card.json` from scratch.
```
