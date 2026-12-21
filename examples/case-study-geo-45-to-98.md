# Case Study: Lifting a B2B SaaS Site from 45/100 (Grade D) to 98/100 (Grade A) in 15 Minutes

| Dimension | Before (`45 / 100`) | Fix Applied via `generateFixArtifacts: true` | After (`98 / 100`) |
| :--- | :--- | :--- | :--- |
| **AI Search Bots** | Only `12 / 75` allowed (wildcard `Disallow: /docs/`) | Deployed `fixArtifacts.robotsTxtSnippet` + `Content-Signal: search=yes, ai-train=no` | `75 / 75` search & citation bots allowed |
| **`/llms.txt` & Agent Files** | Missing (`404` SPA HTML soft-404) | Uploaded `fixArtifacts.llmsTxt`, `agentCardJson`, and `tdmRepJson` | Valid `/llms.txt` (`0` broken links) + Google A2A + TDM |
| **AEO JSON-LD Schema** | `0` valid structured schemas | Pasted `fixArtifacts.jsonLdScript` into `<head>` | Valid `Organization` + `WebSite` + `FAQPage` `@graph` |
| **Total Audit Cost** | Legacy 4096 MB browser tool: `$0.045/URL` | `@engineer_abz/ai-readiness-geo-auditor` (`256 MB`) | **`$0.0025/URL`** (18× cheaper) |

Run this exact audit on your site: [AI Readiness, GEO & llms.txt Auditor on Apify Store](https://apify.com/engineer_abz/ai-readiness-geo-auditor).
