/* Shared 2026 UX Engine:
   - Live Cloudflare DNS-over-HTTPS Hero Sandbox + Shareable #domain= URL Hash
   - 1200x630 Canvas Scorecard PNG Exporter
   - Subtle Synthesized WebAudio Haptics (with Mute toggle)
   - Linear Spotlight Borders + Stripe Fluid Canvas Mesh
   - Raycast Global Cmd+K Command Palette (loads 203+ pSEO entities dynamically)
   - White-Label Client PDF Report Preview Modal + Live stats.json Hydrator + DevTools Easter Egg
*/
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
    el._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // =========================================================================
  // 0. SUBTLE SYNTHESIZED WEBAUDIO HAPTICS (14ms tick, zero audio files)
  // =========================================================================
  let soundMuted = localStorage.getItem('abz-muted') === '1';
  let audioCtx = null;
  function playTick(freq = 620, dur = 0.014) {
    if (soundMuted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.018, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  // Theme & Sound toggles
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
      playTick(520);
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('abz-theme', next);
      syncThemeIcon();
    });
  }

  const navActions = document.querySelector('.nav-actions');
  if (navActions && !document.getElementById('sound-toggle')) {
    const sBtn = document.createElement('button');
    sBtn.id = 'sound-toggle';
    sBtn.className = 'icon-btn';
    sBtn.type = 'button';
    sBtn.title = 'Toggle subtle tactile UI sound';
    sBtn.textContent = soundMuted ? '🔇' : '🔊';
    sBtn.addEventListener('click', () => {
      soundMuted = !soundMuted;
      localStorage.setItem('abz-muted', soundMuted ? '1' : '0');
      sBtn.textContent = soundMuted ? '🔇' : '🔊';
      if (!soundMuted) playTick(740);
      showToast(soundMuted ? 'UI haptics muted' : 'Subtle UI haptics enabled');
    });
    navActions.insertBefore(sBtn, themeBtn || navActions.firstChild);
  }

  // Mobile nav drawer
  const mobileBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Copy, Download & Pre-Fill Deep-Link helpers
  document.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      playTick(700);
      const target = document.getElementById(copyBtn.dataset.copy);
      if (target) {
        await navigator.clipboard.writeText(target.textContent);
        showToast('Copied cleanly to clipboard');
      }
      return;
    }
    const dlBtn = e.target.closest('[data-download]');
    if (dlBtn) {
      playTick(760);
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
      return;
    }
    const prefillBtn = e.target.closest('[data-prefill-actor]');
    if (prefillBtn) {
      playTick(680);
      const actorKind = prefillBtn.dataset.prefillActor;
      let payload = {};
      if (actorKind === 'geo') {
        const u = (document.getElementById('llms-url')?.value || 'https://apify.com').trim();
        payload = { urls: [u], verifyLlmsLinks: true, generateFixArtifacts: true, generateExecutiveReport: true };
      } else if (actorKind === 'email') {
        const d = (document.getElementById('live-domain-input')?.value || document.getElementById('dmarc-dom')?.value || 'apify.com').trim();
        payload = { domains: [d], generateFixRecords: true, generateExecutiveReport: true };
      }
      try {
        await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
        showToast('Copied pre-filled Apify JSON input — paste directly in Console!');
      } catch (_) {}
    }
  });

  // Tab groups (Studio & Integrations)
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const groupName = group.dataset.tabGroup;
    group.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTick(560);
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
      playTick(500);
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      btn.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
    });
  });

  // =========================================================================
  // 1. LIVE HERO DNS-OVER-HTTPS SANDBOX + SHAREABLE #domain= + PNG SCORECARD
  // =========================================================================
  let lastLiveAudit = {
    domain: 'apify.com',
    score: 100,
    grade: 'A',
    risk: 'LOW',
    dmarc: 'reject',
    spfLookups: 4,
    mxCount: 5,
    tlsRpt: true
  };

  function setPreviewUI(score, title, sub, pillars, jsonText) {
    const ring = document.getElementById('pv-ring');
    const val = document.getElementById('pv-val');
    const titleEl = document.getElementById('pv-title');
    const subEl = document.getElementById('pv-sub');
    const pilEl = document.getElementById('pv-pillars');
    const jsonEl = document.getElementById('pv-json');
    if (!ring || !pilEl) return;
    const circ = 2 * Math.PI * 34;
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ * (1 - Math.max(0, Math.min(100, score)) / 100);
    ring.style.stroke = score >= 85 ? 'var(--accent)' : (score >= 60 ? 'var(--warn)' : 'var(--danger)');
    val.textContent = score;
    titleEl.textContent = title;
    subEl.textContent = sub;
    pilEl.innerHTML = pillars.map(([name, pct, lbl]) => `
      <div class="pillar-row">
        <div class="pillar-top"><span>${name}</span><span class="tnum">${lbl}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>`).join('');
    jsonEl.textContent = jsonText;
  }

  async function dohFetch(name, type) {
    const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`;
    const res = await fetch(url, { headers: { Accept: 'application/dns-json' } });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.Answer || []).map((a) => String(a.data || '').replace(/^"|"$/g, '').replace(/" "/g, ''));
  }

  async function runLiveDnsAudit(rawInput, updateHash = true) {
    const clean = String(rawInput || '').trim().toLowerCase()
      .replace(/^https?:\/\//, '').replace(/^.*@/, '').split('/')[0].split(':')[0].replace(/^www\./, '');
    if (!clean || !clean.includes('.')) {
      showToast('Enter a valid domain like stripe.com');
      return;
    }
    const inputEl = document.getElementById('live-domain-input');
    if (inputEl) inputEl.value = clean;
    if (updateHash) {
      history.replaceState(null, '', '#domain=' + encodeURIComponent(clean));
    }

    const subEl = document.getElementById('pv-sub');
    if (subEl) subEl.textContent = `Querying live Cloudflare DoH for ${clean}...`;

    const t0 = performance.now();
    try {
      const [mx, txt, dmarcRecs, tlsRptRecs, mtaStsRecs] = await Promise.all([
        dohFetch(clean, 'MX'),
        dohFetch(clean, 'TXT'),
        dohFetch('_dmarc.' + clean, 'TXT'),
        dohFetch('_smtp._tls.' + clean, 'TXT'),
        dohFetch('_mta-sts.' + clean, 'TXT'),
      ]);
      const ms = Math.max(1, Math.round(performance.now() - t0));

      const spfList = txt.filter((r) => r.toLowerCase().startsWith('v=spf1'));
      const spfRaw = spfList[0] || '';
      const spfTokens = spfRaw.split(/\s+/).filter(Boolean);
      const lookupRe = /^[+\-~?]?(include:|a(?::|\/|$)|mx(?::|\/|$)|ptr(?::|$)|exists:|redirect=)/i;
      const spfLookups = spfTokens.filter((t) => lookupRe.test(t)).length;
      const spfAll = [...spfTokens].reverse().find((t) => /^[-~?+]all$/i.test(t)) || 'missing';

      const dmarcRaw = dmarcRecs.find((r) => r.toLowerCase().startsWith('v=dmarc1')) || '';
      const pMatch = dmarcRaw.match(/\bp\s*=\s*(reject|quarantine|none)\b/i);
      const dmarcPol = pMatch ? pMatch[1].toLowerCase() : 'missing';
      const hasRua = /rua=/i.test(dmarcRaw);
      const hasTlsRpt = tlsRptRecs.some((r) => r.toLowerCase().startsWith('v=tlsrptv1'));
      const hasMtaSts = mtaStsRecs.some((r) => r.toLowerCase().startsWith('v=stsv1'));

      let mxPts = mx.length > 0 ? 20 : 0;
      let spfPts = 0;
      if (spfList.length === 1) {
        spfPts += 15;
        if (spfLookups <= 10) spfPts += 10;
        if (spfAll === '-all') spfPts += 5;
        else if (spfAll === '~all') spfPts += 3;
      }
      let dmarcPts = 0;
      if (dmarcRaw) {
        dmarcPts += 10;
        if (dmarcPol === 'reject') dmarcPts += 18;
        else if (dmarcPol === 'quarantine') dmarcPts += 12;
        else if (dmarcPol === 'none') dmarcPts += 4;
        if (hasRua) dmarcPts += 7;
      }
      let transPts = (hasTlsRpt ? 7 : 0) + (hasMtaSts ? 8 : 0);
      const score = Math.min(100, mxPts + spfPts + dmarcPts + transPts);
      const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 40 ? 'D' : 'F';
      const risk = (!spfRaw || !dmarcRaw) ? 'CRITICAL' : (dmarcPol === 'none' || spfLookups > 10 || spfList.length > 1) ? 'HIGH' : (dmarcPol === 'quarantine' || spfAll === '~all') ? 'MEDIUM' : 'LOW';

      lastLiveAudit = { domain: clean, score, grade, risk, dmarc: dmarcPol, spfLookups, mxCount: mx.length, tlsRpt: hasTlsRpt };
      playTick(820);
      setPreviewUI(
        score,
        `${clean} — Grade ${grade} (${risk} Risk)`,
        `Live Browser DoH · ${ms} ms · MX: ${mx.length} · DMARC: p=${dmarcPol}`,
        [
          ['MX Mail Routing', Math.round((mxPts / 20) * 100), `${mxPts}/20`],
          [`SPF Policy (${spfLookups}/10 lookups)`, Math.round((spfPts / 30) * 100), `${spfPts}/30`],
          [`DMARC Enforcement (p=${dmarcPol})`, Math.round((dmarcPts / 35) * 100), `${dmarcPts}/35`],
          ['Transport (MTA-STS + TLS-RPT)', Math.round((transPts / 15) * 100), `${transPts}/15`],
        ],
        JSON.stringify({
          domain: clean,
          liveBrowserScore: score,
          grade,
          spoofingRisk: risk,
          spf: { present: spfList.length > 0, topLevelLookups: spfLookups, qualifier: spfAll },
          dmarc: { present: Boolean(dmarcRaw), policy: dmarcPol, ruaPresent: hasRua },
          transport: { mtaStsTxt: hasMtaSts, tlsRpt: hasTlsRpt },
          unlockOnApifyCloud: ['55 DKIM Selectors', 'Recursive SPF Flattener', 'BIMI Tiny-PS', 'TLS :443', '75 AI Bots']
        }, null, 2)
      );
    } catch (err) {
      if (subEl) subEl.textContent = 'Live DoH blocked by network — showing verified cloud output.';
    }
  }

  const sandboxForm = document.getElementById('live-sandbox-form');
  if (sandboxForm) {
    sandboxForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runLiveDnsAudit(document.getElementById('live-domain-input').value, true);
    });
    document.querySelectorAll('[data-try-domain]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTick(620);
        runLiveDnsAudit(btn.dataset.tryDomain, true);
      });
    });
  }

  // Shareable URL hash button
  document.getElementById('btn-share-audit')?.addEventListener('click', async () => {
    playTick(720);
    const shareUrl = `${window.location.origin}${window.location.pathname}#domain=${encodeURIComponent(lastLiveAudit.domain)}`;
    await navigator.clipboard.writeText(shareUrl);
    showToast('Copied shareable live audit link!');
  });

  // One-Click 1200x630 LinkedIn/X Scorecard PNG Exporter
  document.getElementById('btn-download-scorecard')?.addEventListener('click', () => {
    playTick(840);
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 630;
    const g = c.getContext('2d');
    const bgGrad = g.createLinearGradient(0, 0, 1200, 630);
    bgGrad.addColorStop(0, '#08090a'); bgGrad.addColorStop(1, '#111622');
    g.fillStyle = bgGrad; g.fillRect(0, 0, 1200, 630);

    // Subtle radial emerald accent
    const rad = g.createRadialGradient(920, 290, 20, 920, 290, 320);
    rad.addColorStop(0, 'rgba(16,185,129,0.22)'); rad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rad; g.fillRect(0, 0, 1200, 630);

    // Border frame
    g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = 2;
    g.strokeRect(28, 28, 1144, 574);

    // Brand label
    g.fillStyle = '#10b981'; g.font = 'bold 22px Inter, sans-serif';
    g.fillText('LIVE DNS & DELIVERABILITY SCORECARD · ENGINEER ABZ', 72, 96);

    // Domain title
    g.fillStyle = '#f7f8f8'; g.font = '800 58px Inter, sans-serif';
    g.fillText(lastLiveAudit.domain, 72, 185);

    // Metrics
    g.fillStyle = '#a1a1aa'; g.font = '600 26px Inter, sans-serif';
    g.fillText(`Spoofing Risk: ${lastLiveAudit.risk}   ·   DMARC: p=${lastLiveAudit.dmarc}`, 72, 250);
    g.fillText(`SPF Lookups: ${lastLiveAudit.spfLookups}/10   ·   MX Records: ${lastLiveAudit.mxCount}`, 72, 296);

    // Circular score gauge
    const cx = 940, cy = 295, r = 125;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 18; g.stroke();
    const col = lastLiveAudit.score >= 85 ? '#10b981' : (lastLiveAudit.score >= 60 ? '#f59e0b' : '#ef4444');
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (lastLiveAudit.score / 100)));
    g.strokeStyle = col; g.lineWidth = 18; g.lineCap = 'round'; g.stroke();

    g.fillStyle = '#ffffff'; g.font = '800 72px Inter, sans-serif'; g.textAlign = 'center';
    g.fillText(`${lastLiveAudit.score}`, cx, cy + 16);
    g.fillStyle = col; g.font = '700 24px Inter, sans-serif';
    g.fillText(`GRADE ${lastLiveAudit.grade}`, cx, cy + 56);

    // Footer watermark
    g.textAlign = 'left'; g.fillStyle = '#71717a'; g.font = '500 20px monospace';
    g.fillText('Verify your domain free -> engineerabdullahbinzafar.github.io/apify-ai-geo-email-mcp-toolkit/', 72, 556);

    const a = document.createElement('a');
    a.download = `${lastLiveAudit.domain}-scorecard.png`;
    a.href = c.toDataURL('image/png');
    a.click();
    showToast(`Downloaded ${lastLiveAudit.domain}-scorecard.png (1200×630)!`);
  });

  // Preview mode tabs (Live DNS vs GEO Sample vs MCP Sample)
  const sampleModes = {
    geo: () => setPreviewUI(95, 'apify.com — Grade A (GEO Ready)', 'Verified Apify Cloud Run · 256 MB · 75/75 AI Bots', [
      ['AI Crawler Access (75 Bots)', 100, '25/25'],
      ['llms.txt & Agent Manifests', 88, '22/25'],
      ['AEO JSON-LD Structured Data', 100, '25/25'],
      ['SSR Readability & Signals', 92, '23/25'],
    ], JSON.stringify({ normalizedUrl: 'https://apify.com/', overallScore: 95, grade: 'A', allowedBotsCount: 75, llmsTxt: { found: true, brokenLinksCount: 0 }, contentSignal: ['search=yes'] }, null, 2)),
    mcp: () => setPreviewUI(92, 'secure-mcp.example — Grade A (LOW Risk)', 'Verified MCP Audit · 128 MB · OAuth 2.1 + A2A', [
      ['Protocol Discovery (MCP/A2A/OpenAPI)', 93, '28/30'],
      ['Tool Schema & Injection Hygiene', 96, '24/25'],
      ['Security & OAuth 2.1 RFC 9728', 90, '27/30'],
      ['Performance (HTTP/3 & Latency)', 87, '13/15'],
    ], JSON.stringify({ normalizedUrl: 'https://secure-mcp.example/', overallScore: 92, securityRisk: 'LOW', discoveredProtocols: ['MCP', 'Google A2A', 'OpenAPI', 'OAuth 2.1'], promptInjectionRisk: false }, null, 2))
  };

  document.querySelectorAll('.preview-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTick(600);
      document.querySelectorAll('.preview-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.pv === 'live') runLiveDnsAudit(document.getElementById('live-domain-input')?.value || 'apify.com', false);
      else if (sampleModes[btn.dataset.pv]) sampleModes[btn.dataset.pv]();
    });
  });

  // Auto-run if URL hash contains #domain=example.com, else initialize with live apify.com
  if (document.getElementById('pv-ring')) {
    const hashMatch = window.location.hash.match(/domain=([^&]+)/i);
    if (hashMatch && hashMatch[1]) {
      runLiveDnsAudit(decodeURIComponent(hashMatch[1]), false);
    } else {
      runLiveDnsAudit('apify.com', false);
    }
  }

  // =========================================================================
  // 2. ROI COST-SAVINGS CALCULATOR (with tactile WebAudio ticks)
  // =========================================================================
  const roiSlider = document.getElementById('roi-slider');
  let lastTickVal = 0;
  function updateRoi(fromUser) {
    if (!roiSlider) return;
    const vol = Number(roiSlider.value);
    if (fromUser && Math.abs(vol - lastTickVal) >= 2000) {
      playTick(420 + (vol / 100000) * 320, 0.01);
      lastTickVal = vol;
    }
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
    roiSlider.addEventListener('input', () => updateRoi(true));
    updateRoi(false);
  }

  // =========================================================================
  // 3. 4 INTERACTIVE CLIENT-SIDE BUILDERS
  // =========================================================================
  function updateLlms() {
    const out = document.getElementById('out-llms');
    if (!out) return;
    const name = document.getElementById('llms-name').value.trim() || 'Acme Platform';
    const url = (document.getElementById('llms-url').value.trim() || 'https://example.com').replace(/\/$/, '');
    const desc = document.getElementById('llms-desc').value.trim() || 'Official technical documentation.';
    const pol = document.getElementById('llms-policy').value;
    const cs = pol === 'search-only' ? 'Content-Signal: search=yes, ai-input=yes, ai-train=no' : 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';
    const trainBlock = pol === 'search-only' ? '\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n' : '\nUser-agent: GPTBot\nAllow: /\n';
    out.textContent = `# ${name}\n\n> ${desc}\n\n## Core Documentation\n- [Homepage](${url}/): Canonical overview\n- [Docs](${url}/docs): Developer reference & quickstarts\n- [Pricing](${url}/pricing): Plans & usage tiers\n\n## Agent & Machine Manifests\n- [XML Sitemap](${url}/sitemap.xml)\n- [Google A2A Agent Card](${url}/.well-known/agent-card.json)\n- [MCP Server Manifest](${url}/.well-known/mcp.json)\n\n# --- Paste below into /robots.txt ---\nUser-agent: *\n${cs}\nAllow: /\n\nUser-agent: OAI-SearchBot\nUser-agent: Claude-SearchBot\nUser-agent: PerplexityBot\nUser-agent: DuckAssistBot\nAllow: /${trainBlock}Sitemap: ${url}/sitemap.xml`;
  }
  function updateDmarc() {
    const out = document.getElementById('out-dmarc');
    if (!out) return;
    const dom = (document.getElementById('dmarc-dom').value.trim() || 'example.com').replace(/^https?:\/\//, '').split('/')[0];
    const pol = document.getElementById('dmarc-pol').value;
    const rua = document.getElementById('dmarc-rua').value.trim() || ('dmarc@' + dom);
    const svg = document.getElementById('dmarc-svg').value.trim();
    let txt = `; 1. Hardened DMARC TXT Record\nHost:  _dmarc.${dom}\nType:  TXT\nValue: v=DMARC1; p=${pol}; sp=${pol}; adkim=r; aspf=r; pct=100; rua=mailto:${rua}\n\n; 2. SMTP TLS Reporting (TLS-RPT)\nHost:  _smtp._tls.${dom}\nType:  TXT\nValue: v=TLSRPTv1; rua=mailto:tls-reports@${dom}\n\n; 3. MTA-STS Discovery Record\nHost:  _mta-sts.${dom}\nType:  TXT\nValue: v=STSv1; id=2026122201`;
    if (svg) txt += `\n\n; 4. BIMI Logo Record (SVG Tiny-PS, zero <script>)\nHost:  default._bimi.${dom}\nType:  TXT\nValue: v=BIMI1; l=${svg};`;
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
    out.textContent = `Total Length: ${raw.length} chars | RFC 1035 TXT Chunks (<=255 chars): ${chunks.length}\n\n` + chunks.map((c, i) => `Chunk ${i + 1} (${c.length} chars):\n"${c}"`).join('\n\n');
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

  // Live table search filter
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
  // 4. WHITE-LABEL CLIENT PDF REPORT PREVIEW MODAL & SELF-AUDIT MODAL
  // =========================================================================
  const reportModal = document.getElementById('report-modal');
  document.querySelectorAll('[data-open-report]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playTick(660);
      reportModal?.classList.add('open');
    });
  });
  reportModal?.addEventListener('click', (e) => {
    if (e.target === reportModal || e.target.closest('[data-close-modal]')) {
      reportModal.classList.remove('open');
    }
  });

  // =========================================================================
  // 5. LINEAR SPOTLIGHT + STRIPE FLUID MESH CANVAS + SCROLL REVEAL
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
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  }

  // =========================================================================
  // 6. HYDRATE LIVE STATS.JSON TELEMETRY
  // =========================================================================
  const pathParts = window.location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const repoIdx = pathParts.indexOf('apify-ai-geo-email-mcp-toolkit');
  const relDepth = repoIdx >= 0 ? Math.max(0, pathParts.length - repoIdx - 1) : 0;
  const basePrefix = relDepth > 0 ? '../'.repeat(relDepth) : './';

  fetch(basePrefix + 'data/stats.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((st) => {
      if (!st) return;
      const pagesEl = document.getElementById('stat-pages');
      if (pagesEl && st.totalPages) pagesEl.textContent = st.totalPages + '+';
    })
    .catch(() => {});

  // =========================================================================
  // 7. RAYCAST GLOBAL COMMAND PALETTE (Cmd+K / Ctrl+K + 203+ Dynamic pSEO Entities!)
  // =========================================================================
  const commands = [
    { title: 'Run AI Readiness & GEO Auditor (75+ AI Bots)', sub: 'Apify Store · 256 MB · $0.0025/URL', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/ai-readiness-geo-auditor', '_blank') },
    { title: 'Run Email Deliverability & DNS Auditor (142+ ESPs)', sub: 'Apify Store · 128 MB · $0.0020/domain', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/email-deliverability-dns-auditor', '_blank') },
    { title: 'Run MCP & A2A Endpoint Security Auditor', sub: 'Apify Store · 128 MB · $0.0020/endpoint', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/mcp-agent-endpoint-auditor', '_blank') },
    { title: 'Live Top-100 AI & SaaS Readiness Leaderboard', sub: 'Weekly automated /llms.txt & DMARC benchmark', badge: 'Top 100', action: () => { window.location.href = basePrefix + 'leaderboard/'; } },
    { title: 'Browse All 75 AI Bot Rule Pages', sub: 'GPTBot, ClaudeBot, PerplexityBot, DeepSeekBot, GrokBot...', badge: '75 Bots', action: () => { window.location.href = basePrefix + 'bots/'; } },
    { title: 'Browse All 73 Outbound SPF ESP Guides', sub: 'SendGrid, Google Workspace, HubSpot, Klaviyo, Postmark...', badge: '73 SPF', action: () => { window.location.href = basePrefix + 'spf/'; } },
    { title: 'Browse All 55 DKIM Selector Guides', sub: 'google, selector1, s1, k1, hs1, pm, protonmail...', badge: '55 DKIM', action: () => { window.location.href = basePrefix + 'dkim/'; } },
    { title: 'Copy Hosted Apify MCP Config (Claude / Cursor)', sub: 'Copies mcp.apify.com JSON for all 3 Actors', badge: 'Copy', action: async () => {
      await navigator.clipboard.writeText(JSON.stringify({ mcpServers: { 'apify-engineer-abz-auditors': { url: 'https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor', headers: { Authorization: 'Bearer YOUR_APIFY_API_TOKEN' } } } }, null, 2));
      showToast('Copied MCP config JSON!');
    }},
    { title: 'Open 4 Free Interactive Builders', sub: '/llms.txt, DMARC/BIMI, SPF 255-Char Splitter, AEO JSON-LD', badge: 'Tool', action: () => { window.location.href = basePrefix + '#studio'; } },
    { title: 'Toggle Light / Dark Theme', sub: 'Linear Midnight ↔ Pearl Daylight', badge: 'Theme', action: () => { themeBtn?.click(); } }
  ];

  // Hydrate 203+ programmatic SEO pages into Cmd+K lazily
  fetch(basePrefix + 'data/cmd-index.json')
    .then((r) => (r.ok ? r.json() : []))
    .then((rows) => {
      for (const row of rows) {
        commands.push({ title: row.t, sub: row.s, badge: row.b, action: () => { window.location.href = basePrefix + row.u; } });
      }
    })
    .catch(() => {});

  if (navActions && !document.getElementById('cmd-open-btn')) {
    const trigger = document.createElement('button');
    trigger.id = 'cmd-open-btn';
    trigger.className = 'cmd-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Open Command Palette');
    trigger.innerHTML = `<span class="cmd-trigger-text">Search 200+ Guides</span><kbd class="keycap">⌘K</kbd>`;
    navActions.insertBefore(trigger, navActions.firstChild);
    trigger.addEventListener('click', openCmd);
  }

  const backdrop = document.createElement('div');
  backdrop.className = 'cmd-backdrop';
  backdrop.innerHTML = `
    <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">
      <div class="cmd-input-row">
        <span style="color:var(--ink-muted)">⌘</span>
        <input id="cmd-search" type="text" placeholder="Search 75 AI bots, 73 SPF ESPs, 55 DKIM selectors, Leaderboard, or commands..." autocomplete="off" />
        <kbd class="keycap">Esc</kbd>
      </div>
      <div class="cmd-list" id="cmd-list"></div>
      <div class="cmd-foot">
        <span><kbd class="keycap">↑</kbd> <kbd class="keycap">↓</kbd> Navigate · <kbd class="keycap">↵</kbd> Open</span>
        <span>Engineer ABZ · 200+ Indexed Pages</span>
      </div>
    </div>`;
  document.body.appendChild(backdrop);

  const cmdInput = backdrop.querySelector('#cmd-search');
  const cmdList = backdrop.querySelector('#cmd-list');
  let filtered = commands.slice(0, 14);
  let selIdx = 0;

  function renderCmdList() {
    cmdList.innerHTML = filtered.slice(0, 20).map((c, idx) => `
      <button class="cmd-item ${idx === selIdx ? 'selected' : ''}" data-idx="${idx}" type="button">
        <span><strong>${c.title}</strong><span class="cmd-item-sub">${c.sub}</span></span>
        <kbd class="keycap">${c.badge}</kbd>
      </button>`).join('') || `<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:0.86rem">No matching bots, ESPs, or commands.</div>`;
  }

  function openCmd() {
    playTick(640);
    backdrop.classList.add('open');
    cmdInput.value = '';
    filtered = commands.slice(0, 14);
    selIdx = 0;
    renderCmdList();
    setTimeout(() => cmdInput.focus(), 10);
  }
  function closeCmd() { backdrop.classList.remove('open'); }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCmd();
    const item = e.target.closest('.cmd-item');
    if (item) {
      playTick(760);
      const cmd = filtered[Number(item.dataset.idx)];
      closeCmd();
      if (cmd) cmd.action();
    }
  });

  cmdInput.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filtered = q ? commands.filter((c) => (c.title + ' ' + c.sub + ' ' + c.badge).toLowerCase().includes(q)) : commands.slice(0, 14);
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
    else if (e.key === 'ArrowDown') { e.preventDefault(); playTick(480, 0.008); selIdx = Math.min(Math.min(20, filtered.length) - 1, selIdx + 1); renderCmdList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); playTick(520, 0.008); selIdx = Math.max(0, selIdx - 1); renderCmdList(); }
    else if (e.key === 'Enter' && filtered[selIdx]) { e.preventDefault(); playTick(780); const c = filtered[selIdx]; closeCmd(); c.action(); }
  });

  // =========================================================================
  // 8. DEVTOOLS CONSOLE EASTER EGG (%c telemetry for F12 engineers)
  // =========================================================================
  try {
    console.log(
      '%c ENGINEER ABZ %c 128–256 MB Deterministic AI Search, DNS & MCP Security Suite ',
      'background:#10b981;color:#050608;font-weight:800;padding:4px 8px;border-radius:6px 0 0 6px;',
      'background:#141518;color:#f7f8f8;font-weight:600;padding:4px 10px;border-radius:0 6px 6px 0;border:1px solid #27272a;'
    );
    console.log(
      '%cInspecting the DOM? Nice. Now audit your own MCP endpoint or DNS zone:\n' +
      '  MCP Server: https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor\n' +
      '  Apify Store: https://apify.com/engineer_abz',
      'color:#a1a1aa;font-family:monospace;font-size:12px;'
    );
  } catch (_) {}
})();
