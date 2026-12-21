# Drop-in `.cursorrules` Snippet for AI Search GEO, Email DNS & MCP Security

Paste this block into your project's `.cursorrules` so Cursor automatically audits your site, email DNS, and MCP endpoints before every production release:

```markdown
## Pre-Release AI Search (GEO), Email Deliverability & MCP Security Rules
- Before deploying public web pages or docs, run `engineer_abz/ai-readiness-geo-auditor` via Apify MCP (`generateFixArtifacts: true`, `verifyLlmsLinks: true`) and confirm `overallScore >= 85`, 0 broken `/llms.txt` links, and `OAI-SearchBot` / `Claude-SearchBot` / `PerplexityBot` allowed.
- Before launching outbound email or updating DNS records, run `engineer_abz/email-deliverability-dns-auditor` (`generateFixRecords: true`) and confirm `spf.dnsLookupCount <= 10`, `dmarc.policy == "reject"`, `spoofingRisk == "LOW"`, and `dnsHygiene.danglingCnameRisks == []`.
- Before shipping any MCP server or Google A2A agent endpoint, run `engineer_abz/mcp-agent-endpoint-auditor` (`generateFixManifests: true`) and confirm `securityRisk == "LOW"` and `schemaHygiene.promptInjectionRisk == false`.
```
