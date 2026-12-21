// Node.js 18+ Quickstart (zero dependencies)
const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) throw new Error("Set APIFY_TOKEN first.");

async function runActor(actorId, input) {
  const res = await fetch(`https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const geo = await runActor("engineer_abz~ai-readiness-geo-auditor", {
  urls: ["https://apify.com"],
  generateFixArtifacts: true,
});
console.log("GEO Score:", geo[0].overallScore, "Grade:", geo[0].grade);
