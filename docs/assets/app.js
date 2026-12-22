/* Shared interactive UX layer: theme switcher, live audit preview, ROI calculator, builders, downloads, FAQ & search */
(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('abz-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  function showToast(msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.textContent = isLight ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('abz-theme', next);
      syncThemeIcon();
    });
  }

  // Mobile nav drawer
  const mobileBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Copy & Download helpers
  document.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const target = document.getElementById(copyBtn.dataset.copy);
      if (target) {
        await navigator.clipboard.writeText(target.textContent);
        showToast('Copied to clipboard');
      }
      return;
    }
    const dlBtn = e.target.closest('[data-download]');
    if (dlBtn) {
      const target = document.getElementById(dlBtn.dataset.download);
      const fname = dlBtn.dataset.filename || 'output.txt';
      if (target) {
        const blob = new Blob([target.textContent], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast('Downloaded ' + fname);
      }
    }
  });

  // Tab groups (Studio & Integrations)
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const groupName = group.dataset.tabGroup;
    group.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll(`[data-panel-group="${groupName}"]`).forEach((p) => {
          p.classList.toggle('active', p.id === btn.dataset.target);
        });
      });
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      btn.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
    });
  });

  // Live Interactive Audit Preview Switcher (Hero)
  const previewData = {
    geo: {
      score: 95,
      title: 'apify.com — Grade A (GEO Ready)',
      sub: '256 MB RAM · 75/75 AI Bots Allowed · $0.0002 compute',
      pillars: [
        ['AI Crawler Access (75 Bots)', 100, '25/25'],
        ['llms.txt & Agent Manifests', 88, '22/25'],
        ['AEO JSON-LD Structured Data', 100, '25/25'],
        ['SSR Readability & Signals', 92, '23/25'],
      ],
      json: `{
  "normalizedUrl": "https://apify.com/",
  "overallScore": 95, "grade": "A",
  "aiCrawlerAccess": { "allowedBotsCount": 75, "contentSignalDirectives": ["search=yes"] },
  "llmsAndAgentFiles": { "llmsTxt": { "found": true, "brokenLinksCount": 0 } },
  "fixArtifacts": { "llmsTxt": "# Apify...", "agentCardJson": "{...}" }
}`
    },
    email: {
      score: 100,
      title: 'apify.com — Grade A (LOW Spoofing Risk)',
      sub: '128 MB RAM · Google Workspace · $0.00008 compute',
      pillars: [
        ['Email Auth (MX/SPF/DMARC/DKIM)', 100, '45/45'],
        ['Transport (MTA-STS/TLS-RPT/BIMI)', 100, '25/25'],
        ['DNS Hygiene (DNSSEC/CAA/CNAME)', 100, '15/15'],
        ['TLS :443 Certificate Posture', 100, '15/15'],
      ],
      json: `{
  "normalizedDomain": "apify.com",
  "overallScore": 100, "spoofingRisk": "LOW",
  "mx": { "emailProvider": "Google Workspace" },
  "spf": { "dnsLookupCount": 4, "exceedsTenLookupLimit": false, "allQualifier": "-all" },
  "dmarc": { "policy": "reject", "ruaPresent": true },
  "dnsHygiene": { "danglingCnameRisks": [] }
}`
    },
    mcp: {
      score: 92,
      title: 'secure-mcp.example — Grade A (LOW Risk)',
      sub: '128 MB RAM · MCP + Google A2A + OAuth 2.1',
      pillars: [
        ['Protocol Discovery (MCP/A2A/OpenAPI)', 93, '28/30'],
        ['Tool Schema & Injection Hygiene', 96, '24/25'],
        ['Security & OAuth 2.1 RFC 9728', 90, '27/30'],
        ['Performance (HTTP/3 & Latency)', 87, '13/15'],
      ],
      json: `{
  "normalizedUrl": "https://secure-mcp.example/",
  "overallScore": 92, "securityRisk": "LOW",
  "manifests": { "discoveredProtocols": ["MCP", "Google A2A", "OpenAPI", "OAuth 2.1"] },
  "schemaHygiene": { "toolOrSkillCount": 8, "promptInjectionRisk": false },
  "securityPosture": { "httpsEnforced": true, "hstsEnabled": true, "corsWildcardExposed": false }
}`
    }
  };

  function renderPreview(key) {
    const d = previewData[key];
    if (!d) return;
    const ring = document.getElementById('pv-ring');
    const val = document.getElementById('pv-val');
    const title = document.getElementById('pv-title');
    const sub = document.getElementById('pv-sub');
    const pillars = document.getElementById('pv-pillars');
    const jsonEl = document.getElementById('pv-json');
    if (!ring || !pillars) return;
    const circ = 2 * Math.PI * 34;
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ * (1 - d.score / 100);
    val.textContent = d.score;
    title.textContent = d.title;
    sub.textContent = d.sub;
    pillars.innerHTML = d.pillars.map(([name, pct, lbl]) => `
      <div class="pillar-row">
        <div class="pillar-top"><span>${name}</span><span>${lbl}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>`).join('');
    jsonEl.textContent = d.json;
  }

  document.querySelectorAll('.preview-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preview-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPreview(btn.dataset.pv);
    });
  });
  if (document.getElementById('pv-ring')) renderPreview('geo');

  // ROI Cost-Savings Calculator
  const roiSlider = document.getElementById('roi-slider');
  function updateRoi() {
    if (!roiSlider) return;
    const vol = Number(roiSlider.value);
    const ours = vol * 0.0020;
    const theirs = vol * 0.0400;
    const saved = Math.max(0, theirs - ours);
    document.getElementById('roi-vol').textContent = vol.toLocaleString();
    document.getElementById('roi-ours').textContent = '$' + ours.toFixed(2);
    document.getElementById('roi-theirs').textContent = '$' + theirs.toFixed(0);
    document.getElementById('roi-saved').textContent = '$' + saved.toLocaleString(undefined, { maximumFractionDigits: 0 }) + '/mo';
    document.getElementById('roi-annual').textContent = '$' + (saved * 12).toLocaleString(undefined, { maximumFractionDigits: 0 }) + ' saved per year';
  }
  if (roiSlider) {
    roiSlider.addEventListener('input', updateRoi);
    updateRoi();
  }

  // 4 Interactive Builders
  function updateLlms() {
    const out = document.getElementById('out-llms');
    if (!out) return;
    const name = document.getElementById('llms-name').value.trim() || 'Acme Platform';
    const url = (document.getElementById('llms-url').value.trim() || 'https://example.com').replace(/\/$/, '');
    const desc = document.getElementById('llms-desc').value.trim() || 'Official technical documentation.';
    const pol = document.getElementById('llms-policy').value;
    const cs = pol === 'search-only' ? 'Content-Signal: search=yes, ai-input=yes, ai-train=no' : 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';
    const trainBlock = pol === 'search-only' ? '\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n' : '\nUser-agent: GPTBot\nAllow: /\n';
    out.textContent =
`# ${name}

> ${desc}

## Core Documentation
- [Homepage](${url}/): Canonical overview
- [Docs](${url}/docs): Developer reference & quickstarts
- [Pricing](${url}/pricing): Plans & usage tiers

## Agent & Machine Manifests
- [XML Sitemap](${url}/sitemap.xml)
- [Google A2A Agent Card](${url}/.well-known/agent-card.json)
- [MCP Server Manifest](${url}/.well-known/mcp.json)

# --- Paste below into /robots.txt ---
User-agent: *
${cs}
Allow: /

User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: DuckAssistBot
Allow: /${trainBlock}Sitemap: ${url}/sitemap.xml`;
  }

  function updateDmarc() {
    const out = document.getElementById('out-dmarc');
    if (!out) return;
    const dom = (document.getElementById('dmarc-dom').value.trim() || 'example.com').replace(/^https?:\/\//, '').split('/')[0];
    const pol = document.getElementById('dmarc-pol').value;
    const rua = document.getElementById('dmarc-rua').value.trim() || ('dmarc@' + dom);
    const svg = document.getElementById('dmarc-svg').value.trim();
    let txt =
`; 1. Hardened DMARC TXT Record
Host:  _dmarc.${dom}
Type:  TXT
Value: v=DMARC1; p=${pol}; sp=${pol}; adkim=r; aspf=r; pct=100; rua=mailto:${rua}

; 2. SMTP TLS Reporting (TLS-RPT)
Host:  _smtp._tls.${dom}
Type:  TXT
Value: v=TLSRPTv1; rua=mailto:tls-reports@${dom}

; 3. MTA-STS Discovery Record
Host:  _mta-sts.${dom}
Type:  TXT
Value: v=STSv1; id=2026122101`;
    if (svg) {
      txt += `\n\n; 4. BIMI Logo Record (Must be SVG Tiny-PS, zero <script>)\nHost:  default._bimi.${dom}\nType:  TXT\nValue: v=BIMI1; l=${svg};`;
    }
    out.textContent = txt;
  }

  function updateSpf() {
    const inp = document.getElementById('spf-input');
    const out = document.getElementById('out-spf');
    if (!inp || !out) return;
    const raw = inp.value.trim();
    const tokens = raw.split(/\s+/).filter(Boolean);
    const lookupRe = /^[+\-~?]?(include:|a(?::|\/|$)|mx(?::|\/|$)|ptr(?::|$)|exists:|redirect=)/i;
    const lookups = tokens.filter((t) => lookupRe.test(t)).length;
    const st = document.getElementById('spf-status');
    if (st) {
      st.innerHTML = lookups > 10
        ? `<div class="status-pill status-bad">⚠ ${lookups} / 10 Top-Level Lookups — RFC 7208 PermError! Flatten CIDRs on Apify.</div>`
        : `<div class="status-pill status-ok">✓ ${lookups} / 10 Top-Level Lookups (Run Apify for recursive nested lookup count)</div>`;
    }
    const chunks = [];
    let cur = '';
    for (const tok of tokens) {
      const cand = cur ? cur + ' ' + tok : tok;
      if (cand.length <= 255) cur = cand;
      else { if (cur) chunks.push(cur); cur = tok; }
    }
    if (cur) chunks.push(cur);
    out.textContent =
      `Total Length: ${raw.length} chars | RFC 1035 TXT Chunks (<=255 chars): ${chunks.length}\n\n` +
      chunks.map((c, i) => `Chunk ${i + 1} (${c.length} chars):\n"${c}"`).join('\n\n');
  }

  function updateJsonLd() {
    const out = document.getElementById('out-jsonld');
    if (!out) return;
    const org = document.getElementById('ld-org').value.trim() || 'Acme AI';
    const url = (document.getElementById('ld-url').value.trim() || 'https://example.com').replace(/\/$/, '');
    const q = document.getElementById('ld-q').value.trim() || 'How does automated GEO & DNS auditing work?';
    const a = document.getElementById('ld-a').value.trim() || 'Deterministic 128-256 MB cloud checks with copy-paste fix artifacts.';
    const doc = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', name: org, url },
        { '@type': 'WebSite', name: org, url },
        { '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }] }
      ]
    };
    out.textContent = `<script type="application/ld+json">\n${JSON.stringify(doc, null, 2)}\n<\/script>`;
  }

  ['llms-name', 'llms-url', 'llms-desc', 'llms-policy'].forEach((id) => document.getElementById(id)?.addEventListener('input', updateLlms));
  ['dmarc-dom', 'dmarc-pol', 'dmarc-rua', 'dmarc-svg'].forEach((id) => document.getElementById(id)?.addEventListener('input', updateDmarc));
  document.getElementById('spf-input')?.addEventListener('input', updateSpf);
  ['ld-org', 'ld-url', 'ld-q', 'ld-a'].forEach((id) => document.getElementById(id)?.addEventListener('input', updateJsonLd));
  updateLlms(); updateDmarc(); updateSpf(); updateJsonLd();

  // Live filter for 75 AI Crawlers table
  const botSearch = document.getElementById('bot-search');
  if (botSearch) {
    botSearch.addEventListener('input', () => {
      const q = botSearch.value.trim().toLowerCase();
      document.querySelectorAll('#bots-table tbody tr').forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // =========================================================================
  // 1. LINEAR MOUSE-TRACKING SPOTLIGHT BORDER & GLOW
  // =========================================================================
  const spotlightEls = document.querySelectorAll('.card, .roi-box, .prose-card');
  if (spotlightEls.length && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      for (const el of spotlightEls) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }
    }, { passive: true });
  }

  // =========================================================================
  // 2. STRIPE-INSPIRED FLUID CANVAS MESH BACKDROP (60fps, ultra-lightweight)
  // =========================================================================
  const meshCanvas = document.getElementById('mesh-canvas');
  if (meshCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = meshCanvas.getContext('2d');
    let w = 0, h = 0, raf = 0;
    const orbs = [
      { x: 0.18, y: 0.25, vx: 0.00018, vy: 0.00014, r: 0.42, cDark: 'rgba(94,106,210,0.22)', cLight: 'rgba(83,58,253,0.12)' },
      { x: 0.82, y: 0.20, vx: -0.00015, vy: 0.00019, r: 0.38, cDark: 'rgba(16,185,129,0.18)', cLight: 'rgba(5,150,105,0.11)' },
      { x: 0.55, y: 0.72, vx: 0.00013, vy: -0.00016, r: 0.36, cDark: 'rgba(56,189,248,0.15)', cLight: 'rgba(2,132,199,0.10)' }
    ];
    function resize() {
      const rect = meshCanvas.parentElement.getBoundingClientRect();
      w = meshCanvas.width = Math.max(1, Math.floor(rect.width * 0.5));
      h = meshCanvas.height = Math.max(1, Math.floor(rect.height * 0.5));
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    function tick() {
      ctx.clearRect(0, 0, w, h);
      const isLight = root.getAttribute('data-theme') === 'light';
      for (const o of orbs) {
        o.x += o.vx; o.y += o.vy;
        if (o.x < 0.05 || o.x > 0.95) o.vx *= -1;
        if (o.y < 0.05 || o.y > 0.95) o.vy *= -1;
        const gx = o.x * w, gy = o.y * h, gr = o.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        grad.addColorStop(0, isLight ? o.cLight : o.cDark);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    });
  }

  // =========================================================================
  // 3. SCROLL-TRIGGERED STAGGERED REVEAL CHOREOGRAPHY
  // =========================================================================
  const revealTargets = document.querySelectorAll('.card, .roi-box, .studio, .prose-card, .faq-item, .proof-item');
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  }

  // =========================================================================
  // 4. RAYCAST GLOBAL COMMAND PALETTE (Cmd+K / Ctrl+K)
  // =========================================================================
  const isSubpage = /\/(llms-txt-checker|dmarc-spf-checker|mcp-security-checker|ai-crawlers-list)\//.test(window.location.pathname);
  const basePrefix = isSubpage ? '../' : './';
  const commands = [
    { title: 'Run AI Readiness & GEO Auditor (75+ AI Bots)', sub: 'Apify Store · 256 MB · $0.0025/URL', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/ai-readiness-geo-auditor', '_blank') },
    { title: 'Run Email Deliverability & DNS Auditor (142+ ESPs)', sub: 'Apify Store · 128 MB · $0.0020/domain', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/email-deliverability-dns-auditor', '_blank') },
    { title: 'Run MCP & A2A Endpoint Security Auditor', sub: 'Apify Store · 128 MB · $0.0020/endpoint', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/mcp-agent-endpoint-auditor', '_blank') },
    { title: 'Open 4 Free Interactive Builders', sub: '/llms.txt, DMARC/BIMI, SPF 255-Char Splitter, AEO JSON-LD', badge: 'Tool', action: () => { window.location.href = basePrefix + '#studio'; } },
    { title: 'Open ROI Cost-Savings Calculator', sub: 'Compare 128-256 MB vs 4096 MB legacy tools', badge: 'ROI', action: () => { window.location.href = basePrefix + '#calculator'; } },
    { title: 'Copy Hosted Apify MCP Config (Claude / Cursor)', sub: 'Copies mcp.apify.com JSON for all 3 Actors', badge: 'Copy', action: async () => {
      await navigator.clipboard.writeText(JSON.stringify({ mcpServers: { 'apify-engineer-abz-auditors': { url: 'https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor', headers: { Authorization: 'Bearer YOUR_APIFY_API_TOKEN' } } } }, null, 2));
      showToast('Copied MCP config JSON!');
    }},
    { title: 'Guide: /llms.txt & AI Search GEO Checker', sub: 'RFC 9309, Content-Signal & A2A specs', badge: 'Guide', action: () => { window.location.href = basePrefix + 'llms-txt-checker/'; } },
    { title: 'Guide: Bulk DMARC, SPF 10-Lookup & BIMI Tiny-PS', sub: 'Fix SPF PermErrors & dangling CNAMEs', badge: 'Guide', action: () => { window.location.href = basePrefix + 'dmarc-spf-checker/'; } },
    { title: 'Guide: MCP Server & Google A2A Security', sub: 'OAuth 2.1 RFC 9728, CORS & prompt-injection defense', badge: 'Guide', action: () => { window.location.href = basePrefix + 'mcp-security-checker/'; } },
    { title: 'Directory: Search All 75+ Global AI Crawlers', sub: 'OpenAI, Claude, Perplexity, Gemini, DeepSeek, Grok', badge: '75 Bots', action: () => { window.location.href = basePrefix + 'ai-crawlers-list/'; } },
    { title: 'Toggle Light / Dark Theme', sub: 'Switch between Linear Midnight & Pearl Daylight', badge: 'Theme', action: () => { themeBtn?.click(); showToast('Theme switched'); } }
  ];

  // Inject Command Palette trigger into nav-actions automatically on every page
  const navActions = document.querySelector('.nav-actions');
  if (navActions && !document.getElementById('cmd-open-btn')) {
    const trigger = document.createElement('button');
    trigger.id = 'cmd-open-btn';
    trigger.className = 'cmd-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Open Command Palette');
    trigger.innerHTML = `<span class="cmd-trigger-text">Quick Jump</span><kbd class="keycap">⌘K</kbd>`;
    navActions.insertBefore(trigger, navActions.firstChild);
    trigger.addEventListener('click', openCmd);
  }

  // Inject Command Palette modal DOM
  const backdrop = document.createElement('div');
  backdrop.className = 'cmd-backdrop';
  backdrop.innerHTML = `
    <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">
      <div class="cmd-input-row">
        <span style="color:var(--ink-muted)">⌘</span>
        <input id="cmd-search" type="text" placeholder="Type a command, actor, guide, or action..." autocomplete="off" />
        <kbd class="keycap">Esc</kbd>
      </div>
      <div class="cmd-list" id="cmd-list"></div>
      <div class="cmd-foot">
        <span><kbd class="keycap">↑</kbd> <kbd class="keycap">↓</kbd> Navigate · <kbd class="keycap">↵</kbd> Run</span>
        <span>Engineer ABZ · 3 Live MCP Actors</span>
      </div>
    </div>`;
  document.body.appendChild(backdrop);

  const cmdInput = backdrop.querySelector('#cmd-search');
  const cmdList = backdrop.querySelector('#cmd-list');
  let filtered = commands.slice();
  let selIdx = 0;

  function renderCmdList() {
    cmdList.innerHTML = filtered.map((c, idx) => `
      <button class="cmd-item ${idx === selIdx ? 'selected' : ''}" data-idx="${idx}" type="button">
        <span><strong>${c.title}</strong><span class="cmd-item-sub">${c.sub}</span></span>
        <kbd class="keycap">${c.badge}</kbd>
      </button>`).join('') || `<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:0.86rem">No matching commands.</div>`;
  }

  function openCmd() {
    backdrop.classList.add('open');
    cmdInput.value = '';
    filtered = commands.slice();
    selIdx = 0;
    renderCmdList();
    setTimeout(() => cmdInput.focus(), 10);
  }
  function closeCmd() { backdrop.classList.remove('open'); }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCmd();
    const item = e.target.closest('.cmd-item');
    if (item) {
      const cmd = filtered[Number(item.dataset.idx)];
      closeCmd();
      if (cmd) cmd.action();
    }
  });

  cmdInput.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filtered = commands.filter((c) => (c.title + ' ' + c.sub + ' ' + c.badge).toLowerCase().includes(q));
    selIdx = 0;
    renderCmdList();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) closeCmd();
      else openCmd();
      return;
    }
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeCmd(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); selIdx = Math.min(filtered.length - 1, selIdx + 1); renderCmdList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selIdx = Math.max(0, selIdx - 1); renderCmdList(); }
    else if (e.key === 'Enter' && filtered[selIdx]) { e.preventDefault(); const c = filtered[selIdx]; closeCmd(); c.action(); }
  });
})();
