#!/usr/bin/env node
const [mode, ...rest] = process.argv.slice(2);
const token = (process.env.APIFY_TOKEN || "").trim();
if (!mode || !["geo", "email", "mcp"].includes(mode) || rest.length === 0) {
  console.error("Usage: APIFY_TOKEN=... geo-email-audit <geo|email|mcp> <target1> [target2...] [--fix] [--min-score N]");
  process.exit(1);
}
if (!token) {
  console.error("Missing APIFY_TOKEN environment variable (get $5/mo free credits at https://apify.com).");
  process.exit(1);
}

let fix = false;
let minScore = 0;
const targets = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i] === "--fix") fix = true;
  else if (rest[i] === "--min-score" && rest[i + 1]) { minScore = Number(rest[++i]); }
  else targets.push(rest[i]);
}

const map = {
  geo: ["engineer_abz~ai-readiness-geo-auditor", { urls: targets, generateFixArtifacts: fix, compactMode: true }],
  email: ["engineer_abz~email-deliverability-dns-auditor", { domains: targets, generateFixRecords: fix, compactMode: true }],
  mcp: ["engineer_abz~mcp-agent-endpoint-auditor", { endpoints: targets, generateFixManifests: fix, compactMode: true }],
};

const [actorId, payload] = map[mode];
const resp = await fetch(`https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});
if (!resp.ok) {
  console.error(`Apify API error ${resp.status}: ${await resp.text()}`);
  process.exit(1);
}
const items = await resp.json();
console.log(JSON.stringify(items, null, 2));
if (minScore > 0 && items.some((x) => Number(x.overallScore || 0) < minScore)) {
  process.exit(2);
}
