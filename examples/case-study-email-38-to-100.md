# Case Study: Turning a 38/100 (CRITICAL Spoofing Risk) Cold-Email Domain into 100/100 (LOW Risk)

| Dimension | Before (`38 / 100`, `CRITICAL`) | Fix Applied via `generateFixRecords: true` | After (`100 / 100`, `LOW`) |
| :--- | :--- | :--- | :--- |
| **SPF Recursive Lookups** | `14 / 10` (`PermError` — Gmail/Outlook soft-bouncing) | Published `recommendedDnsRecords.spf.spfTxtChunks` (0-lookup flattened CIDRs, `<=255` chars/chunk) | `0 / 10` lookups, `-all` hardfail |
| **DMARC & DKIM** | `p=none`, `0` active DKIM selectors | Applied staged `_dmarc` (`p=reject; sp=reject; rua=...`) + `dkimRecommendation` 2048-bit key | `p=reject` + 2048-bit RSA DKIM |
| **Transport & Brand Trust** | No MTA-STS, no TLS-RPT, broken BIMI SVG | Published `recommendedDnsRecords.mtaSts`, `tlsRpt`, and Tiny-PS SVG | Enforced MTA-STS + TLS-RPT + Tiny-PS BIMI |
| **Bulk Cost (1,000 Domains)** | Competitor 4096 MB Actor: `~$50.00` | `@engineer_abz/email-deliverability-dns-auditor` (`128 MB`) | **`$2.00`** (25× cheaper) |

Audit up to 500 domains in one run: [Email Deliverability, DMARC, SPF & TLS DNS Auditor on Apify Store](https://apify.com/engineer_abz/email-deliverability-dns-auditor).
