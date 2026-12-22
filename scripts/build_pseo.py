#!/usr/bin/env python3
"""Programmatic SEO & GEO Static Generator (208+ Stripe/Linear-Styled Pages).

Generates:
- 75 AI Crawler pages:     docs/bots/<slug>/index.html + docs/bots/index.html
- 73 SPF ESP pages:        docs/spf/<slug>/index.html  + docs/spf/index.html
- 55 DKIM Selector pages:  docs/dkim/<slug>/index.html + docs/dkim/index.html
- Top-100 Leaderboard:     docs/leaderboard/index.html (searchable & sortable)
- Command Palette Index:   docs/data/cmd-index.json
- Complete SEO/GEO Feeds:  docs/sitemap.xml, docs/llms-full.txt, data/indexnow_urls.json
"""

from __future__ import annotations

import html
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
OUT_DIR = ROOT / "docs"
TODAY = datetime.now(timezone.utc).strftime("%Y-%m-%d")

BASE_URL = "https://engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit"
APIFY_GEO_URL = "https://apify.com/engineer_abz/ai-readiness-geo-auditor?fpr=abz"
APIFY_EMAIL_URL = "https://apify.com/engineer_abz/email-deliverability-dns-auditor?fpr=abz"
APIFY_MCP_URL = "https://apify.com/engineer_abz/mcp-agent-endpoint-auditor?fpr=abz"

SPECULATION_RULES = """<script type="speculationrules">
{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}
</script>"""

# Load centralized Apify referral & repo config (swap ?fpr=CODE in data/site-config.json)
_SITE_CFG_PATH = DATA_DIR / "site-config.json"
if _SITE_CFG_PATH.exists():
    _SITE_CFG = json.loads(_SITE_CFG_PATH.read_text(encoding="utf-8"))
    APIFY_REFERRAL_URL = _SITE_CFG.get("apifyReferralUrl") or APIFY_GEO_URL
else:
    APIFY_REFERRAL_URL = "https://apify.com/engineer_abz"

BOT_OWNER_DOMAINS: dict[str, str] = {
    "Alibaba (Quark / Qwen)": "qwen.ai",
    "Allen Institute (OLMo)": "allenai.org",
    "Amazon (Alexa / Nova)": "amazon.com",
    "Andi AI": "andisearch.com",
    "Anthropic (Claude)": "anthropic.com",
    "Apple Intelligence": "apple.com",
    "Baidu (ERNIE Bot)": "baidu.com",
    "Brave (Leo AI)": "brave.com",
    "Browserbase": "browserbase.com",
    "ByteDance (Doubao)": "bytedance.com",
    "ByteDance (TikTok AI)": "tiktok.com",
    "Cohere": "cohere.com",
    "Common Crawl": "commoncrawl.org",
    "DeepSeek": "deepseek.com",
    "Diffbot Knowledge Graph": "diffbot.com",
    "DuckDuckGo (DuckAssist)": "duckduckgo.com",
    "Exa Neural Search": "exa.ai",
    "Firecrawl": "firecrawl.dev",
    "Google (Gemini / Vertex AI)": "google.com",
    "Huawei (Petal / Pangu)": "huawei.com",
    "HuggingFace": "huggingface.co",
    "Jina AI Reader": "jina.ai",
    "Kagi (FastGPT)": "kagi.com",
    "LAION / Multimodal": "laion.ai",
    "Meta (Meta AI / Llama)": "meta.com",
    "Microsoft (Copilot)": "microsoft.com",
    "MiniMax AI": "minimaxi.com",
    "Mistral AI": "mistral.ai",
    "Mojeek": "mojeek.com",
    "Moonshot AI (Kimi)": "moonshot.ai",
    "NICT LLM Corpus": "nict.go.jp",
    "Naver (HyperCLOVA X)": "naver.com",
    "OpenAI (ChatGPT)": "openai.com",
    "Perplexity AI": "perplexity.ai",
    "Phind": "phind.com",
    "SenseTime (SenseNova)": "sensetime.com",
    "Spider.cloud": "spider.cloud",
    "Tavily AI": "tavily.com",
    "Tencent (Hunyuan)": "tencent.com",
    "Timpi AI": "timpi.io",
    "Webz.io": "webz.io",
    "Webz.io / Omgili": "webz.io",
    "Yandex (YaGPT)": "yandex.com",
    "You.com": "you.com",
    "Zhipu AI (GLM)": "zhipuai.cn",
    "iAsk.ai": "iask.ai",
    "xAI (Grok)": "x.ai",
}

PROVIDER_DOMAINS: dict[str, str] = {
    "ActiveCampaign": "activecampaign.com",
    "Adobe Marketo": "marketo.com",
    "Alibaba Mail": "alibabacloud.com",
    "Amazon SES": "aws.amazon.com",
    "Apple iCloud": "icloud.com",
    "Atlassian": "atlassian.com",
    "Braze": "braze.com",
    "Brevo (Sendinblue)": "brevo.com",
    "Campaign Monitor": "campaignmonitor.com",
    "Cisco Secure Email": "cisco.com",
    "Constant Contact": "constantcontact.com",
    "Customer.io": "customer.io",
    "DocuSign": "docusign.com",
    "Elastic Email": "elasticemail.com",
    "Enterprise / Multi-ESP Standard": "dmarc.org",
    "Fastmail": "fastmail.com",
    "Feishu / Lark": "larksuite.com",
    "ForwardEmail": "forwardemail.net",
    "Freshdesk": "freshdesk.com",
    "Freshworks": "freshworks.com",
    "Front": "front.com",
    "GoDaddy": "godaddy.com",
    "Google Workspace": "workspace.google.com",
    "Help Scout": "helpscout.com",
    "Hornetsecurity": "hornetsecurity.com",
    "Hostinger": "hostinger.com",
    "HubSpot": "hubspot.com",
    "IONOS": "ionos.com",
    "ImprovMX": "improvmx.com",
    "Infomaniak": "infomaniak.com",
    "Intercom": "intercom.com",
    "Kit (ConvertKit)": "kit.com",
    "Klaviyo": "klaviyo.com",
    "Loops": "loops.so",
    "MailChannels": "mailchannels.com",
    "Mailchimp": "mailchimp.com",
    "Mailchimp Transactional (Mandrill)": "mandrill.com",
    "MailerSend": "mailersend.com",
    "Mailgun": "mailgun.com",
    "Mailjet": "mailjet.com",
    "Microsoft 365": "microsoft.com",
    "Migadu": "migadu.com",
    "Mimecast": "mimecast.com",
    "Namecheap Private Email": "namecheap.com",
    "OVHcloud": "ovhcloud.com",
    "Oracle NetSuite": "netsuite.com",
    "Postmark": "postmarkapp.com",
    "Proofpoint": "proofpoint.com",
    "Proton Mail": "proton.me",
    "Rackspace": "rackspace.com",
    "Resend": "resend.com",
    "SMTP2GO": "smtp2go.com",
    "Salesforce": "salesforce.com",
    "Salesforce Marketing Cloud": "salesforce.com",
    "Salesforce Pardot": "salesforce.com",
    "SendGrid": "sendgrid.com",
    "ServiceNow": "servicenow.com",
    "Shopify": "shopify.com",
    "SocketLabs": "socketlabs.com",
    "SparkPost (Bird)": "bird.com",
    "Squarespace": "squarespace.com",
    "Stripe": "stripe.com",
    "Substack": "substack.com",
    "Tencent Exmail": "exmail.qq.com",
    "Titan Email": "titan.email",
    "VK WorkMail": "vk.company",
    "Wix": "wix.com",
    "Workday": "workday.com",
    "Yandex 360": "yandex.com",
    "Zendesk": "zendesk.com",
    "Zoho Campaigns": "zoho.com",
    "Zoho Mail": "zoho.com",
    "Zoho ZeptoMail": "zoho.com",
    "beehiiv": "beehiiv.com",
}


def brand_logo_img(domain: str, alt: str, large: bool = False) -> str:
    cls = "entity-logo-lg" if large else "entity-logo"
    sz = 38 if large else 22
    esc_dom = html.escape(domain)
    esc_alt = html.escape(alt)
    return (
        f'<img class="{cls}" src="https://www.google.com/s2/favicons?domain={esc_dom}&sz=64" '
        f'alt="{esc_alt}" width="{sz}" height="{sz}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />'
    )


def brand_link_cell(label: str, domain: str | None) -> str:
    if not domain:
        return html.escape(label)
    esc_dom = html.escape(domain)
    esc_lbl = html.escape(label)
    return (
        f'<span class="entity-cell">{brand_logo_img(domain, label)}'
        f'<a href="https://{esc_dom}" target="_blank" rel="noopener noreferrer">{esc_lbl}</a></span>'
    )


def render_shell(
    *,
    title: str,
    description: str,
    canonical: str,
    depth: int,
    active_nav: str,
    crumb_html: str,
    hero_badge: str,
    h1: str,
    subtitle: str,
    cta_url: str,
    cta_label: str,
    main_html: str,
    json_ld: dict[str, Any],
) -> str:
    prefix = "../" * depth if depth > 0 else "./"
    nav_items = [
        ("home", f"{prefix}#actors", "Actors"),
        ("leaderboard", f"{prefix}leaderboard/", "Leaderboard"),
        ("bots", f"{prefix}bots/", "75 Bots"),
        ("spf", f"{prefix}spf/", "SPF & DKIM"),
    ]
    nav_parts = []
    for k, href, label in nav_items:
        cls = ' class="active"' if k == active_nav else ""
        nav_parts.append(f'<a{cls} href="{href}">{label}</a>')
    nav_html = "".join(nav_parts)
    return f"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{html.escape(title)} — Engineer Abdullah Bin Zafar</title>
  <meta name="description" content="{html.escape(description)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#FAF8F5" />
  <link rel="icon" type="image/svg+xml" href="{prefix}assets/favicon.svg" />
  <link rel="canonical" href="{canonical}" />
  <meta property="og:title" content="{html.escape(title)}" />
  <meta property="og:description" content="{html.escape(description)}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{BASE_URL}/assets/og-banner.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Lexend:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{prefix}assets/design-system.css" />
  <script type="application/ld+json">{json.dumps(json_ld, separators=(",", ":"))}</script>
  {SPECULATION_RULES}
</head>
<body>
  <div class="scroll-progress" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="{prefix}"><img class="brand-logo" src="{prefix}assets/favicon.svg" alt="" width="34" height="34" /><span class="brand-name">Engineer Abdullah Bin Zafar</span></a>
      <nav class="nav-links" id="nav-links">{nav_html}</nav>
      <div class="nav-actions">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme">🌙</button>
        <a class="btn btn-primary btn-sm" href="{cta_url}" target="_blank" rel="noopener">{html.escape(cta_label)} ↗</a>
        <button class="icon-btn mobile-toggle" id="mobile-toggle" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>

  <section class="page-hero">
    <div class="container-narrow">
      <div class="breadcrumb">{crumb_html}</div>
      <span class="badge badge-live" style="margin-bottom:14px">{hero_badge}</span>
      <h1>{h1}</h1>
      <p>{subtitle}</p>
    </div>
  </section>

  <main class="section">
    <div class="container-narrow">
      {main_html}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container foot-bottom" style="border-top:none;padding-top:0">
      <span>Updated {TODAY} · Engineer Abdullah Bin Zafar (@engineer_abz) · Affiliate notice: Apify <code>?fpr=abz</code> links may earn a commission at zero extra cost.</span>
      <span><a href="{prefix}">Home</a> · <a href="{prefix}leaderboard/">Top-100 Leaderboard</a> · <a href="{prefix}llms-full.txt">llms-full.txt</a> · <a href="{prefix}sitemap.xml">sitemap.xml</a></span>
    </div>
  </footer>
  <script src="{prefix}assets/app.js"></script>
</body>
</html>
"""


def write_page(rel_path: str, content: str) -> str:
    target = OUT_DIR / rel_path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    clean_rel = rel_path.replace("index.html", "")
    return f"{BASE_URL}/{clean_rel}"


def build_faq_breadcrumb_ld(q: str, ans: str, section_name: str, section_url: str, page_name: str, page_url: str) -> dict[str, Any]:
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE_URL}/"},
                    {"@type": "ListItem", "position": 2, "name": section_name, "item": section_url},
                    {"@type": "ListItem", "position": 3, "name": page_name, "item": page_url},
                ],
            },
            {
                "@type": "FAQPage",
                "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": ans}}],
            },
        ],
    }


def generate_all() -> None:
    entities = json.loads((DATA_DIR / "entities.json").read_text(encoding="utf-8"))
    urls: list[str] = [
        f"{BASE_URL}/",
        f"{BASE_URL}/llms-txt-checker/",
        f"{BASE_URL}/dmarc-spf-checker/",
        f"{BASE_URL}/mcp-security-checker/",
        f"{BASE_URL}/ai-crawlers-list/",
        f"{BASE_URL}/llms.txt",
        f"{BASE_URL}/llms-full.txt",
    ]
    llms_chunks: list[str] = [
        f"# Engineer ABZ — Complete 200+ Entity Technical Reference (Updated {TODAY})\n",
        f"> Live Apify MCP Actors: GEO ({APIFY_GEO_URL}), Email DNS ({APIFY_EMAIL_URL}), MCP Security ({APIFY_MCP_URL}).\n",
    ]
    cmd_index: list[dict[str, str]] = []

    # 1. Generate 75 AI Bot pages + /bots/ directory
    bots = entities.get("bots", [])
    bot_cards: list[str] = []
    for bot in bots:
        slug = bot["slug"]
        canonical = f"{BASE_URL}/bots/{slug}/"
        q = f"How do I configure robots.txt for {bot['name']} ({bot['owner']})?"
        ans = f"{bot['name']} is operated by {bot['owner']} for {bot['purpose']}. {bot['rfc_note']}"
        owner_dom = BOT_OWNER_DOMAINS.get(bot["owner"])
        owner_badge = brand_link_cell(bot["owner"], owner_dom) if owner_dom else html.escape(bot["owner"])
        main_html = f"""
        <div class="prose-card">
          <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <span class="badge badge-warm">Ecosystem: {owner_badge}</span>
            <a class="btn btn-ghost btn-sm" href="../">← All 75 AI Bots</a>
          </div>
          <h2>{html.escape(q)}</h2>
          <p style="margin-bottom:16px">{html.escape(ans)}</p>
          <div class="code-card">
            <div class="code-bar"><span>robots.txt rule for {html.escape(bot['user_agent'])}</span>
              <div class="code-actions">
                <button class="code-btn" data-copy="rule-code">Copy Rule</button>
              </div>
            </div>
            <pre class="code-pre" id="rule-code">{html.escape(bot['recommended_rule'])}</pre>
          </div>
        </div>
        <div class="prose-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
          <div>
            <h2 style="margin-bottom:4px">Audit {html.escape(bot['name'])} + 74 Other AI Bots Live</h2>
            <p>Verify RFC 9309 precedence, Cloudflare <code>Content-Signal</code>, <code>/llms.txt</code> link health &amp; AEO schemas on 256 MB RAM ($0.0025/URL).</p>
          </div>
          <a class="btn btn-accent" href="{APIFY_GEO_URL}" target="_blank" rel="noopener">Run Live GEO Audit on Apify ↗</a>
        </div>"""
        page = render_shell(
            title=f"{bot['name']} robots.txt & AI Readiness Rules",
            description=ans[:155],
            canonical=canonical,
            depth=2,
            active_nav="bots",
            crumb_html=f'<a href="../../">Home</a> / <a href="../">75 AI Bots</a> / <span>{html.escape(bot["name"])}</span>',
            hero_badge=f"AI Crawler · {html.escape(bot['owner'])} · {html.escape(bot['category'].upper())}",
            h1=f"<code>{html.escape(bot['name'])}</code> robots.txt &amp; GEO Guide",
            subtitle=f"Official crawler policy &amp; RFC 9309 configuration for {html.escape(bot['owner'])}.",
            cta_url=APIFY_GEO_URL,
            cta_label="Run GEO Auditor",
            main_html=main_html,
            json_ld=build_faq_breadcrumb_ld(q, ans, "75 AI Bots", f"{BASE_URL}/bots/", bot["name"], canonical),
        )
        urls.append(write_page(f"bots/{slug}/index.html", page))
        llms_chunks.append(f"## {bot['name']} ({bot['owner']} — {bot['category']})\nURL: {canonical}\n{ans}\n```txt\n{bot['recommended_rule']}\n```\n")
        cmd_index.append({"t": f"Bot: {bot['name']} ({bot['owner']})", "s": f"robots.txt & Content-Signal rules · {bot['category']}", "b": "Bot", "u": f"bots/{slug}/"})
        bot_cards.append(
            f'<tr><td><a href="./{slug}/" style="font-weight:700;color:var(--accent)"><code>{html.escape(bot["name"])}</code></a></td>'
            f'<td>{brand_link_cell(bot["owner"], owner_dom)}</td><td><span class="badge">{html.escape(bot["category"])}</span></td>'
            f'<td><a class="btn btn-ghost btn-sm" href="./{slug}/">View Rules →</a></td></tr>'
        )

    bots_hub = render_shell(
        title="75+ AI Crawler robots.txt Guides (GPTBot, ClaudeBot, PerplexityBot)",
        description="Dedicated RFC 9309 robots.txt and Cloudflare Content-Signal guides for all 75 global AI crawlers, search bots, and autonomous agents.",
        canonical=f"{BASE_URL}/bots/",
        depth=1,
        active_nav="bots",
        crumb_html='<a href="../">Home</a> / <span>75 AI Bots</span>',
        hero_badge=f"{len(bots)} Programmatic Bot Guides",
        h1="All 75+ Global AI Crawler Guides",
        subtitle="Filter any AI crawler below to get its exact robots.txt &amp; Content-Signal rules—or audit all 75 live in one 256 MB Apify run.",
        cta_url=APIFY_GEO_URL,
        cta_label="Audit All 75 Bots",
        main_html=f'<input class="search-bar" id="bot-search" type="search" placeholder="Filter 75 AI bots (e.g., Claude, GPTBot, Perplexity, DeepSeek, Grok, Firecrawl)..." />'
                  f'<div class="table-card"><table id="bots-table"><thead><tr><th>User-Agent</th><th>Ecosystem</th><th>Category</th><th>Rule Guide</th></tr></thead><tbody>{"".join(bot_cards)}</tbody></table></div>',
        json_ld={"@context": "https://schema.org", "@type": "CollectionPage", "name": "75+ AI Crawler Guides", "url": f"{BASE_URL}/bots/"},
    )
    urls.append(write_page("bots/index.html", bots_hub))

    # 2. Generate 73 SPF ESP pages + /spf/ directory
    esps = entities.get("spf_esps", [])
    esp_rows: list[str] = []
    for esp in esps:
        slug = esp["slug"]
        canonical = f"{BASE_URL}/spf/{slug}/"
        q = f"How many SPF DNS lookups does {esp['name']} use and how do I fix PermError?"
        ans = f"{esp['name']} uses {esp['include_mechanism']} (~{esp['lookup_cost']} DNS lookup(s)). {esp['common_error']}"
        esp_dom = PROVIDER_DOMAINS.get(esp["name"])
        esp_badge = brand_link_cell(esp["name"], esp_dom)
        main_html = f"""
        <div class="prose-card">
          <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <span class="badge badge-warm">Provider: {esp_badge}</span>
            <a class="btn btn-ghost btn-sm" href="../">← All 73 SPF ESPs</a>
          </div>
          <h2>{html.escape(q)}</h2>
          <p style="margin-bottom:16px">{html.escape(ans)}</p>
          <div class="code-card">
            <div class="code-bar"><span>DNS TXT Record (@) — {html.escape(esp['name'])}</span>
              <button class="code-btn" data-copy="spf-code">Copy Record</button>
            </div>
            <pre class="code-pre" id="spf-code">{html.escape(esp['fix_snippet'])}</pre>
          </div>
        </div>
        <div class="prose-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
          <div>
            <h2 style="margin-bottom:4px">Auto-Flatten Nested {html.escape(esp['name'])} SPF Lookups</h2>
            <p>Recursively count lookups, auto-split &gt;255-char DNS TXT chunks, and probe 55 DKIM selectors on 128 MB RAM ($0.0020/domain).</p>
          </div>
          <a class="btn btn-accent" href="{APIFY_EMAIL_URL}" target="_blank" rel="noopener">Run Bulk SPF &amp; DMARC Audit ↗</a>
        </div>"""
        page = render_shell(
            title=f"{esp['name']} SPF Include & 10-Lookup PermError Fix",
            description=ans[:155],
            canonical=canonical,
            depth=2,
            active_nav="spf",
            crumb_html=f'<a href="../../">Home</a> / <a href="../">73 SPF ESPs</a> / <span>{html.escape(esp["name"])}</span>',
            hero_badge=f"SPF RFC 7208 · Lookup Cost: {esp['lookup_cost']}",
            h1=f"{html.escape(esp['name'])} SPF Record &amp; 10-Lookup Fix",
            subtitle=f"Standard mechanism: <code>{html.escape(esp['include_mechanism'])}</code>",
            cta_url=APIFY_EMAIL_URL,
            cta_label="Run Email Auditor",
            main_html=main_html,
            json_ld=build_faq_breadcrumb_ld(q, ans, "73 SPF ESPs", f"{BASE_URL}/spf/", esp["name"], canonical),
        )
        urls.append(write_page(f"spf/{slug}/index.html", page))
        llms_chunks.append(f"## {esp['name']} SPF\nURL: {canonical}\n{ans}\n")
        cmd_index.append({"t": f"SPF: {esp['name']}", "s": f"{esp['include_mechanism']} · {esp['lookup_cost']} lookup(s)", "b": "SPF", "u": f"spf/{slug}/"})
        esp_logo = brand_logo_img(esp_dom, esp["name"]) if esp_dom else ""
        esp_rows.append(
            f'<tr><td><span class="entity-cell">{esp_logo}<a href="./{slug}/" style="font-weight:700;color:var(--accent)">{html.escape(esp["name"])}</a></span></td>'
            f'<td><code>{html.escape(esp["include_mechanism"])}</code></td><td class="tnum">{esp["lookup_cost"]}</td>'
            f'<td><a class="btn btn-ghost btn-sm" href="./{slug}/">Fix Guide →</a></td></tr>'
        )

    spf_hub = render_shell(
        title="73+ Outbound SaaS SPF Include & 10-Lookup PermError Guides",
        description="Complete RFC 7208 SPF include lookup cost and flattening reference for 73+ outbound email & CRM providers.",
        canonical=f"{BASE_URL}/spf/",
        depth=1,
        active_nav="spf",
        crumb_html='<a href="../">Home</a> / <span>73 SPF ESPs</span>',
        hero_badge=f"{len(esps)} Outbound ESP Guides",
        h1="73+ Outbound SaaS SPF Include Directory",
        subtitle="Check lookup budgets and RFC 7208 PermError remediation for every major transactional, CRM, and marketing email provider.",
        cta_url=APIFY_EMAIL_URL,
        cta_label="Flatten SPF on Apify",
        main_html=f'<input class="search-bar" id="bot-search" type="search" placeholder="Filter 73+ ESPs (e.g., SendGrid, Google, HubSpot, Klaviyo, Postmark, Resend)..." />'
                  f'<div class="table-card"><table id="bots-table"><thead><tr><th>Provider</th><th>SPF Include</th><th>Lookups</th><th>Guide</th></tr></thead><tbody>{"".join(esp_rows)}</tbody></table></div>',
        json_ld={"@context": "https://schema.org", "@type": "CollectionPage", "name": "73+ SPF ESP Guides", "url": f"{BASE_URL}/spf/"},
    )
    urls.append(write_page("spf/index.html", spf_hub))

    # 3. Generate 55 DKIM Selector pages + /dkim/ directory
    dkims = entities.get("dkim_selectors", [])
    dkim_rows: list[str] = []
    for dk in dkims:
        slug = dk["slug"]
        canonical = f"{BASE_URL}/dkim/{slug}/"
        q = f"How do I verify the '{dk['selector']}' DKIM selector ({dk['provider']})?"
        ans = f"Query TXT record '{dk['dns_query']}' for selector '{dk['selector']}' ({dk['provider']}). {dk['common_error']}"
        dk_dom = PROVIDER_DOMAINS.get(dk["provider"])
        dk_badge = brand_link_cell(dk["provider"], dk_dom)
        main_html = f"""
        <div class="prose-card">
          <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <span class="badge badge-warm">Provider: {dk_badge}</span>
            <a class="btn btn-ghost btn-sm" href="../">← All 55 DKIM Selectors</a>
          </div>
          <h2>{html.escape(q)}</h2>
          <p style="margin-bottom:16px">{html.escape(ans)}</p>
          <div class="code-card">
            <div class="code-bar"><span>DKIM DNS Verification ({html.escape(dk['dns_query'])})</span>
              <button class="code-btn" data-copy="dkim-code">Copy Snippet</button>
            </div>
            <pre class="code-pre" id="dkim-code">{html.escape(dk['fix_snippet'])}</pre>
          </div>
        </div>
        <div class="prose-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
          <div>
            <h2 style="margin-bottom:4px">Probe '{html.escape(dk['selector'])}' + 54 Other DKIM Selectors Live</h2>
            <p>Check RSA key bit length (&lt;2048-bit weak key alerts), Ed25519 keys, DMARC, BIMI Tiny-PS &amp; TLS on 128 MB RAM ($0.0020/domain).</p>
          </div>
          <a class="btn btn-accent" href="{APIFY_EMAIL_URL}" target="_blank" rel="noopener">Scan All 55 DKIM Selectors ↗</a>
        </div>"""
        page = render_shell(
            title=f"DKIM Selector '{dk['selector']}' ({dk['provider']}) DNS Guide",
            description=ans[:155],
            canonical=canonical,
            depth=2,
            active_nav="dkim",
            crumb_html=f'<a href="../../">Home</a> / <a href="../">55 DKIM Selectors</a> / <span>{html.escape(dk["selector"])}</span>',
            hero_badge=f"DKIM Selector · {html.escape(dk['provider'])}",
            h1=f"DKIM Selector <code>{html.escape(dk['selector'])}</code> Verification Guide",
            subtitle=f"DNS Query: <code>{html.escape(dk['dns_query'])}</code>",
            cta_url=APIFY_EMAIL_URL,
            cta_label="Scan 55 DKIM",
            main_html=main_html,
            json_ld=build_faq_breadcrumb_ld(q, ans, "55 DKIM Selectors", f"{BASE_URL}/dkim/", dk["selector"], canonical),
        )
        urls.append(write_page(f"dkim/{slug}/index.html", page))
        cmd_index.append({"t": f"DKIM: {dk['selector']} ({dk['provider']})", "s": dk["dns_query"], "b": "DKIM", "u": f"dkim/{slug}/"})
        dkim_rows.append(
            f'<tr><td><a href="./{slug}/" style="font-weight:700;color:var(--accent)"><code>{html.escape(dk["selector"])}</code></a></td>'
            f'<td>{brand_link_cell(dk["provider"], dk_dom)}</td><td><code>{html.escape(dk["dns_query"])}</code></td>'
            f'<td><a class="btn btn-ghost btn-sm" href="./{slug}/">Guide →</a></td></tr>'
        )

    dkim_hub = render_shell(
        title="55 Built-In DKIM Selectors Reference & Key Bit-Length Guide",
        description="Searchable guide to 55 real-world DKIM selectors across Google Workspace, Microsoft 365, SendGrid, Mailgun, HubSpot, Proton Mail & more.",
        canonical=f"{BASE_URL}/dkim/",
        depth=1,
        active_nav="dkim",
        crumb_html='<a href="../">Home</a> / <span>55 DKIM Selectors</span>',
        hero_badge=f"{len(dkims)} DKIM Selector Guides",
        h1="55 Real-World DKIM Selectors Directory",
        subtitle="Every selector probed automatically alongside custom selectors by our 128 MB Email Deliverability &amp; DNS Security Auditor.",
        cta_url=APIFY_EMAIL_URL,
        cta_label="Scan 55 Selectors",
        main_html=f'<input class="search-bar" id="bot-search" type="search" placeholder="Filter 55 DKIM selectors (e.g., google, selector1, s1, k1, hs1, pm, protonmail)..." />'
                  f'<div class="table-card"><table id="bots-table"><thead><tr><th>Selector</th><th>Provider</th><th>DNS Query</th><th>Guide</th></tr></thead><tbody>{"".join(dkim_rows)}</tbody></table></div>',
        json_ld={"@context": "https://schema.org", "@type": "CollectionPage", "name": "55 DKIM Selector Guides", "url": f"{BASE_URL}/dkim/"},
    )
    urls.append(write_page("dkim/index.html", dkim_hub))

    # 4. Live Top-100 AI & SaaS Leaderboard Page
    lb_path = DATA_DIR / "leaderboard.json"
    if lb_path.exists():
        lb = json.loads(lb_path.read_text(encoding="utf-8"))
        summ = lb.get("summary", {})
        rows_html: list[str] = []
        for idx, r in enumerate(lb.get("results", []), 1):
            llms_tag = '<span class="txt-good">Valid</span>' if r.get("llms_txt") else '<span class="txt-bad">Missing</span>'
            dmarc_p = html.escape(str(r.get("dmarc_policy", "missing")))
            dmarc_cls = "txt-good" if dmarc_p == "reject" else ("txt-bad" if dmarc_p in {"none", "missing"} else "")
            dom = str(r["domain"])
            rows_html.append(
                f'<tr><td class="tnum">#{idx}</td>'
                f'<td>{brand_link_cell(dom, dom)}</td>'
                f'<td class="tnum"><strong>{r["geo_score"]}</strong>/100</td>'
                f'<td class="tnum"><strong>{r["email_score"]}</strong>/100</td>'
                f'<td>{llms_tag}</td>'
                f'<td class="{dmarc_cls}"><code>{dmarc_p}</code></td>'
                f'<td><span class="badge badge-live">{html.escape(r["grade"])}</span></td>'
                f'<td><a class="btn btn-ghost btn-sm" href="../#domain={html.escape(dom)}">Live Check →</a></td></tr>'
            )
        lb_main = f"""
        <div class="proof-grid" style="margin-bottom:28px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px">
          <div class="proof-item"><strong>{lb.get('total_domains', 100)}</strong><span>Top AI &amp; SaaS Domains</span></div>
          <div class="proof-item"><strong style="color:var(--accent)">{summ.get('llms_txt_adoption_pct', 0)}%</strong><span>Publish /llms.txt</span></div>
          <div class="proof-item"><strong>{summ.get('dmarc_reject_pct', 0)}%</strong><span>Enforce DMARC reject</span></div>
          <div class="proof-item"><strong>{summ.get('avg_geo_score', 0)}</strong><span>Avg GEO Score</span></div>
          <div class="proof-item"><strong>{summ.get('avg_email_score', 0)}</strong><span>Avg Email Score</span></div>
        </div>
        <input class="search-bar" id="bot-search" type="search" placeholder="Search Top-100 companies (e.g., openai, anthropic, stripe, apify, vercel, cloudflare)..." />
        <div class="table-card">
          <table id="bots-table">
            <thead><tr><th>Rank</th><th>Company</th><th>GEO Score</th><th>Email DNS</th><th>/llms.txt</th><th>DMARC</th><th>Grade</th><th>Action</th></tr></thead>
            <tbody>{"".join(rows_html)}</tbody>
          </table>
        </div>
        <div class="ref-banner">
          <div>
            <h3>Want Your Domain Ranked or Audited Against This Top-100?</h3>
            <p>Start free on Apify with $5/month recurring credits (no credit card required) and run deep 75-bot GEO + 55-DKIM DNS audits in seconds.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <a class="btn btn-accent" href="{html.escape(APIFY_REFERRAL_URL)}" data-apify-ref target="_blank" rel="noopener">Run Free Audit on Apify ↗</a>
            <a class="btn btn-ghost" href="https://github.com/EngineerAbdullahBinZafar/top-saas-ai-readiness-benchmark" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.08);color:#FFFBEB;border-color:rgba(255,255,255,0.22)">Dataset on GitHub ★</a>
          </div>
        </div>
        <p style="margin-top:14px;font-size:0.78rem;color:var(--ink-muted);text-align:center">Company logos and trademarks belong to their respective owners. Outbound links are provided for verification and ecosystem reference.</p>"""
        lb_page = render_shell(
            title="2026 Top-100 AI & SaaS AI-Readiness (llms.txt) & DMARC Leaderboard",
            description=f"Live automated benchmark of 100 top AI & SaaS companies: {summ.get('llms_txt_adoption_pct', 0)}% publish /llms.txt and {summ.get('dmarc_reject_pct', 0)}% enforce DMARC p=reject.",
            canonical=f"{BASE_URL}/leaderboard/",
            depth=1,
            active_nav="leaderboard",
            crumb_html='<a href="../">Home</a> / <span>Top-100 Live Leaderboard</span>',
            hero_badge=f"Updated Weekly · {lb.get('updated_at', TODAY)}",
            h1="2026 Top-100 AI &amp; SaaS Readiness Leaderboard",
            subtitle=f"Automated live benchmark: <strong>{summ.get('llms_txt_adoption_pct', 0)}%</strong> publish <code>/llms.txt</code> and <strong>{summ.get('dmarc_reject_pct', 0)}%</strong> enforce <code>DMARC p=reject</code>. Click any company to inspect live DNS in your browser.",
            cta_url=APIFY_GEO_URL,
            cta_label="Benchmark Your Domain",
            main_html=lb_main,
            json_ld=build_faq_breadcrumb_ld(
                "What percentage of top 100 AI and SaaS companies publish /llms.txt and enforce DMARC p=reject in 2026?",
                f"As of {lb.get('updated_at', TODAY)}, {summ.get('llms_txt_adoption_pct', 0)}% of the Top 100 benchmarked AI and SaaS companies publish /llms.txt and {summ.get('dmarc_reject_pct', 0)}% enforce DMARC p=reject.",
                "Leaderboard",
                f"{BASE_URL}/leaderboard/",
                "2026 Top-100 AI & SaaS Leaderboard",
                f"{BASE_URL}/leaderboard/",
            ),
        )
        urls.append(write_page("leaderboard/index.html", lb_page))

    # 5. Write docs/data/cmd-index.json, docs/data/site-config.json, docs/sitemap.xml, docs/llms-full.txt & data/indexnow_urls.json
    (OUT_DIR / "data").mkdir(parents=True, exist_ok=True)
    if _SITE_CFG_PATH.exists():
        (OUT_DIR / "data" / "site-config.json").write_text(_SITE_CFG_PATH.read_text(encoding="utf-8"), encoding="utf-8")
    (OUT_DIR / "data" / "cmd-index.json").write_text(json.dumps(cmd_index, separators=(",", ":")), encoding="utf-8")

    dedup_urls = list(dict.fromkeys(urls))
    sitemap_entries = "\n".join(f"  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod></url>" for u in dedup_urls)
    (OUT_DIR / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{sitemap_entries}\n</urlset>\n',
        encoding="utf-8",
    )
    (OUT_DIR / "llms-full.txt").write_text("\n".join(llms_chunks), encoding="utf-8")
    (DATA_DIR / "indexnow_urls.json").write_text(json.dumps(dedup_urls, indent=2), encoding="utf-8")
    print(f"Built {len(dedup_urls)} total indexed URLs ({len(bots)} bots + {len(esps)} SPF + {len(dkims)} DKIM + hubs + leaderboard)!")


if __name__ == "__main__":
    generate_all()
