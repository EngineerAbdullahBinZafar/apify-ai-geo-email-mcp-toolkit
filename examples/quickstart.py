"""Python Quickstart — Audit Website GEO, Email Deliverability & MCP Security via Apify."""

import os
from apify_audit_toolkit import ApifyAuditClient

client = ApifyAuditClient(api_token=os.environ["APIFY_TOKEN"])

geo = client.audit_websites_geo(["https://apify.com"], verify_llms_links=True, generate_fix_artifacts=True)
print("GEO Score:", geo[0]["overallScore"], "| Allowed Bots:", geo[0]["aiCrawlerAccess"]["allowedBotsCount"])

email = client.audit_domains_deliverability(["apify.com"], generate_fix_records=True)
print("Email Score:", email[0]["overallScore"], "| Risk:", email[0]["spoofingRisk"])

mcp = client.audit_mcp_endpoints(["https://mcp.apify.com"], generate_fix_manifests=True)
print("MCP Score:", mcp[0]["overallScore"], "| Protocols:", mcp[0]["manifests"]["discoveredProtocols"])
