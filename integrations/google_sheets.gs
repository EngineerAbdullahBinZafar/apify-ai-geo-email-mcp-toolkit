/**
 * Google Sheets Custom Functions for @engineer_abz Apify Cloud Auditors
 *
 * Setup (60 seconds):
 * 1. Open Google Sheets -> Extensions -> Apps Script
 * 2. Paste this file and click Save
 * 3. Project Settings -> Script Properties -> Add Property:
 *    Key: APIFY_TOKEN   Value: <your Apify API token from https://console.apify.com>
 * 4. Use directly in any spreadsheet cell:
 *    =AUDIT_GEO("https://apify.com")
 *    =AUDIT_EMAIL_DNS("apify.com")
 *    =AUDIT_MCP_ENDPOINT("https://mcp.apify.com")
 */

function _getApifyToken_() {
  const token = PropertiesService.getScriptProperties().getProperty("APIFY_TOKEN");
  if (!token) {
    throw new Error("Set Script Property APIFY_TOKEN first (Extensions -> Apps Script -> Project Settings).");
  }
  return token.trim();
}

function _callApifyActorSync_(actorId, payload) {
  const url = "https://api.apify.com/v2/acts/" + actorId + "/run-sync-get-dataset-items";
  const resp = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + _getApifyToken_() },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  if (resp.getResponseCode() >= 300) {
    throw new Error("Apify API error " + resp.getResponseCode() + ": " + resp.getContentText().slice(0, 200));
  }
  const items = JSON.parse(resp.getContentText());
  return Array.isArray(items) && items.length ? items[0] : null;
}

/**
 * Audit a website URL for AI Search Readiness, 75+ AI bots, /llms.txt & AEO schema.
 * @param {string} url Website URL or domain (e.g. "https://apify.com").
 * @return {Array<Array<*>>} Row: [Score, Grade, AllowedBots/75, llms.txt, AEO Schema, Top Issue]
 * @customfunction
 */
function AUDIT_GEO(url) {
  if (!url) return [["Enter URL"]];
  const item = _callApifyActorSync_("engineer_abz~ai-readiness-geo-auditor", {
    urls: [String(url)],
    compactMode: true
  });
  if (!item) return [["No result"]];
  const bots = (item.aiCrawlerAccess && item.aiCrawlerAccess.allowedBotsCount) || 0;
  const llms = item.llmsAndAgentFiles && item.llmsAndAgentFiles.llmsTxt && item.llmsAndAgentFiles.llmsTxt.found ? "YES" : "NO";
  const aeo = item.structuredData && item.structuredData.hasAeoHighValueSchema ? "YES" : "NO";
  const topIssue = item.topIssues && item.topIssues.length ? item.topIssues[0].code : "NONE";
  return [[item.overallScore, item.grade, bots + "/75", llms, aeo, topIssue]];
}

/**
 * Audit a domain for Email Deliverability, 142+ ESPs, SPF 10-lookup, DMARC, 55 DKIM & TLS.
 * @param {string} domain Domain or email (e.g. "apify.com").
 * @return {Array<Array<*>>} Row: [Score, Grade, SpoofingRisk, InboundESP, SPF Lookups, DMARC Policy]
 * @customfunction
 */
function AUDIT_EMAIL_DNS(domain) {
  if (!domain) return [["Enter domain"]];
  const item = _callApifyActorSync_("engineer_abz~email-deliverability-dns-auditor", {
    domains: [String(domain)],
    includeRdap: false,
    compactMode: true
  });
  if (!item) return [["No result"]];
  const esp = (item.mx && item.mx.emailProvider) || "None";
  const spfLookups = ((item.spf && item.spf.dnsLookupCount) || 0) + "/10";
  const dmarc = (item.dmarc && item.dmarc.policy) || "missing";
  return [[item.overallScore, item.deliverabilityGrade, item.spoofingRisk, esp, spfLookups, dmarc]];
}

/**
 * Audit an MCP or Google A2A AI Agent endpoint for manifests, OAuth 2.1, HSTS/CORS & prompt-injection hygiene.
 * @param {string} endpointUrl MCP server or API base URL (e.g. "https://mcp.apify.com").
 * @return {Array<Array<*>>} Row: [Score, Grade, SecurityRisk, Protocols, Tools, PromptInjectionRisk]
 * @customfunction
 */
function AUDIT_MCP_ENDPOINT(endpointUrl) {
  if (!endpointUrl) return [["Enter endpoint URL"]];
  const item = _callApifyActorSync_("engineer_abz~mcp-agent-endpoint-auditor", {
    endpoints: [String(endpointUrl)],
    compactMode: true
  });
  if (!item) return [["No result"]];
  const prots = (item.manifests && item.manifests.discoveredProtocols || []).join(", ") || "None";
  const tools = (item.schemaHygiene && item.schemaHygiene.toolOrSkillCount) || 0;
  const inj = item.schemaHygiene && item.schemaHygiene.promptInjectionRisk ? "CRITICAL" : "CLEAN";
  return [[item.overallScore, item.grade, item.securityRisk, prots, tools, inj]];
}
