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
  const savedTheme = localStorage.getItem('abz-theme-v2');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'light');
  }

  // =========================================================================
  // MULTILINGUAL GLOBAL UX (8 Languages: EN, ES, FR, DE, AR, UR, ZH, JA)
  // =========================================================================
  const I18N = {
    en: {
      badge: '3 Live Apify MCP Actors · 214+ Guides · Live DNS Sandbox',
      h1: 'Deterministic Audits for <span class="hl">AI Search, Email DNS &amp; MCP Security</span>.',
      sub: 'Type any domain on the right for an instant live DNS-over-HTTPS audit—or run our 128–256 MB Apify Cloud Actors across 75+ AI bots, 142+ ESPs, 55 DKIM selectors, and MCP/A2A security with copy-paste fixes &amp; print-to-PDF reports.',
      cta1: 'Start Free on Apify ($5 Credit) ↗',
      cta2: 'View Top-100 AI Leaderboard →',
      actorsH2: 'Three Precision Actors Engineered for Agencies, RevOps &amp; AI Teams',
      calcH2: 'Calculate How Much You Save vs. 4096 MB Browser Scrapers',
      studioH2: '4 Instant Copy-Paste &amp; Download Builders',
      intH2: 'Connect to Claude, Cursor, Python, Node.js, GitHub CI &amp; Google Sheets',
      ecoH2: 'Essential AI, Cloud &amp; Developer Platforms',
      faqH2: 'Built for Clarity, Zero Surprise Bills'
    },
    es: {
      badge: '3 Actores MCP en Apify · 214+ Guías · Sandbox DNS en Vivo',
      h1: 'Auditorías Deterministas para <span class="hl">Búsqueda IA, DNS de Correo y Seguridad MCP</span>.',
      sub: 'Escribe cualquier dominio a la derecha para auditar DNS-over-HTTPS en vivo, o ejecuta nuestros Actores de 128–256 MB en Apify para 75+ bots IA, 142+ ESPs, 55 selectores DKIM y seguridad MCP/A2A.',
      cta1: 'Empezar Gratis en Apify ($5 Crédito) ↗',
      cta2: 'Ver Ranking Top-100 IA →',
      actorsH2: 'Tres Actores de Precisión para Agencias, RevOps y Equipos de IA',
      calcH2: 'Calcula Cuánto Ahorras frente a Scrapers de 4096 MB',
      studioH2: '4 Generadores Instantáneos Gratis en tu Navegador',
      intH2: 'Conecta con Claude, Cursor, Python, Node.js, GitHub CI y Google Sheets',
      ecoH2: 'Plataformas Esenciales de IA, Nube y Desarrollo',
      faqH2: 'Claridad Total, Cero Costos Sorpresa'
    },
    fr: {
      badge: '3 Acteurs MCP Apify · 214+ Guides · Sandbox DNS en Direct',
      h1: 'Audits Déterministes pour <span class="hl">Recherche IA, DNS Email &amp; Sécurité MCP</span>.',
      sub: 'Saisissez un domaine à droite pour un audit DNS-over-HTTPS instantané, ou lancez nos Acteurs Apify ultra-légers (128–256 Mo) sur 75+ bots IA, 142+ ESPs, 55 sélecteurs DKIM et la sécurité MCP/A2A.',
      cta1: 'Démarrer Gratuitement sur Apify (5$) ↗',
      cta2: 'Voir le Classement Top-100 IA →',
      actorsH2: 'Trois Acteurs de Précision pour Agences, RevOps et Équipes IA',
      calcH2: 'Calculez vos Économies face aux Scrapers 4096 Mo',
      studioH2: '4 Générateurs Instantanés 100% Gratuits',
      intH2: 'Intégrez Claude, Cursor, Python, Node.js, GitHub CI et Google Sheets',
      ecoH2: 'Plateformes Essentielles IA, Cloud &amp; Développement',
      faqH2: 'Conçu pour la Clarté, Sans Frais Cachés'
    },
    de: {
      badge: '3 Live Apify MCP-Akteure · 214+ Guides · Live DNS-Sandbox',
      h1: 'Deterministische Audits für <span class="hl">KI-Suche, E-Mail-DNS &amp; MCP-Sicherheit</span>.',
      sub: 'Geben Sie rechts eine Domain für einen sofortigen Live-DNS-over-HTTPS-Check ein – oder nutzen Sie unsere 128–256 MB Apify Cloud-Akteure für 75+ KI-Bots, 142+ ESPs, 55 DKIM-Selektoren und MCP/A2A.',
      cta1: 'Kostenlos auf Apify starten ($5 Guthaben) ↗',
      cta2: 'Top-100 KI-Leaderboard ansehen →',
      actorsH2: 'Drei Präzisions-Akteure für Agenturen, RevOps &amp; KI-Teams',
      calcH2: 'Berechnen Sie Ihre Ersparnis gegenüber 4096-MB-Scrapern',
      studioH2: '4 Kostenlose Sofort-Generatoren im Browser',
      intH2: 'Verbinden mit Claude, Cursor, Python, Node.js, GitHub CI &amp; Sheets',
      ecoH2: 'Wichtige KI-, Cloud- &amp; Entwicklerplattformen',
      faqH2: 'Maximale Klarheit, Keine Versteckten Kosten'
    },
    ar: {
      badge: '3 أدوات Apify MCP مباشرة · أكثر من 214 دليلاً · فحص DNS فوري',
      h1: 'تدقيق دقيق لمحركات <span class="hl">البحث بالذكاء الاصطناعي وDNS البريد وأمان MCP</span>.',
      sub: 'أدخل أي نطاق لإجراء فحص DNS-over-HTTPS مباشر فوراً، أو شغّل أدواتنا السحابية الخفيفة (128–256 ميجابايت) لفحص أكثر من 75 روبوت ذكاء اصطناعي و142 مزود بريد و55 مفتاح DKIM وأمان MCP/A2A.',
      cta1: 'ابدأ مجاناً على Apify (رصيد 5$) ↗',
      cta2: 'عرض تصنيف أفضل 100 شركة ذكاء اصطناعي ←',
      actorsH2: 'ثلاث أدوات احترافية للوكالات وفرق التسويق والذكاء الاصطناعي',
      calcH2: 'احسب مقدار التوفير مقارنة بأدوات 4096 ميجابايت التقليدية',
      studioH2: '4 أدوات توليد فورية مجانية داخل المتصفح',
      intH2: 'اتصل مع Claude وCursor وPython وNode.js وGitHub CI وGoogle Sheets',
      ecoH2: 'أهم منصات الذكاء الاصطناعي والسحابة والمطورين',
      faqH2: 'شفافية كاملة بدون أي تكاليف مفاجئة'
    },
    ur: {
      badge: '3 لائیو Apify MCP ایکٹرز · 214+ گائیڈز · لائیو DNS سینڈ باکس',
      h1: '<span class="hl">AI سرچ، ای میل DNS اور MCP سیکیورٹی</span> کے لیے درست اور تیز آڈٹ۔',
      sub: 'فوری لائیو DNS-over-HTTPS آڈٹ کے لیے کوئی بھی ڈومین درج کریں، یا ہمارے الٹرا-لین 128–256 MB Apify کلاؤڈ ایکٹرز کے ساتھ 75+ AI بوٹس، 142+ ESPs، 55 DKIM اور MCP/A2A سیکیورٹی چیک کریں۔',
      cta1: 'Apify پر مفت شروع کریں ($5 کریڈٹ) ↗',
      cta2: 'ٹاپ-100 AI لیڈربورڈ دیکھیں ←',
      actorsH2: 'ایجنسیز، RevOps اور AI ٹیموں کے لیے تین پروفیشنل ایکٹرز',
      calcH2: '4096 MB بھاری اسکریپرز کے مقابلے میں اپنی بچت کا حساب لگائیں',
      studioH2: '4 مفت فوری کاپی-پیسٹ اور ڈاؤن لوڈ بلڈرز',
      intH2: 'Claude، Cursor، Python، Node.js، GitHub CI اور Google Sheets سے جوڑیں',
      ecoH2: 'اہم AI، کلاؤڈ اور ڈیولپر پلیٹ فارمز',
      faqH2: 'شفاف قیمتیں، کوئی پوشیدہ چارجز نہیں'
    },
    zh: {
      badge: '3 个在线 Apify MCP Actor · 214+ 指南 · 实时 DNS 沙盒',
      h1: '面向 <span class="hl">AI 搜索、邮件 DNS 与 MCP 安全</span> 的确定性审计。',
      sub: '在右侧输入任意域名即可进行实时 DNS-over-HTTPS 检测，或运行我们 128–256 MB 的超轻量 Apify 云端 Actor，覆盖 75+ AI 爬虫、142+ ESP、55 个 DKIM 选择器与 MCP/A2A 安全检测。',
      cta1: '在 Apify 免费开始 ($5 额度) ↗',
      cta2: '查看 Top-100 AI 排行榜 →',
      actorsH2: '为代理商、RevOps 与 AI 团队打造的三款高精度 Actor',
      calcH2: '计算相比 4096 MB 传统爬虫为您节省的费用',
      studioH2: '4 款纯浏览器免费即时生成器',
      intH2: '一键接入 Claude、Cursor、Python、Node.js、GitHub CI 与 Google Sheets',
      ecoH2: '核心 AI、云端与开发者生态平台',
      faqH2: '透明计费，零意外账单'
    },
    ja: {
      badge: '3つのライブ Apify MCP Actor · 214+ ガイド · ライブ DNS サンドボックス',
      h1: '<span class="hl">AI検索・メールDNS・MCPセキュリティ</span>のための高精度監査。',
      sub: '右側にドメインを入力して即座にDNS-over-HTTPSを監査、または128〜256 MBの超軽量Apify Actorで75+ AIボット、142+ ESP、55 DKIMセレクタ、MCP/A2Aセキュリティを一括検証します。',
      cta1: 'Apifyで無料開始 ($5クレジット) ↗',
      cta2: 'Top-100 AIリーダーボードを見る →',
      actorsH2: 'エージェンシー・RevOps・AIチーム向け3つの高精度Actor',
      calcH2: '4096 MB ブラウザスクレイパーとのコスト削減額を計算',
      studioH2: 'ブラウザ完結の無料ジェネレーター4選',
      intH2: 'Claude・Cursor・Python・Node.js・GitHub CI・Sheetsと連携',
      ecoH2: '主要 AI・クラウド・開発者プラットフォーム',
      faqH2: '明快な従量課金、想定外の請求ゼロ'
    }
  };

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    root.lang = lang;
    root.dir = (lang === 'ar' || lang === 'ur') ? 'rtl' : 'ltr';
    localStorage.setItem('abz-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (key === 'h1') el.innerHTML = dict[key];
        else el.textContent = dict[key];
      }
    });
  }

  const langSelect = document.getElementById('lang-select');
  const savedLang = localStorage.getItem('abz-lang');
  if (savedLang && I18N[savedLang]) {
    if (langSelect) langSelect.value = savedLang;
    applyLanguage(savedLang);
  }
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      playTick(660);
      applyLanguage(langSelect.value);
      showToast('Language updated: ' + langSelect.options[langSelect.selectedIndex].text);
    });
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
      localStorage.setItem('abz-theme-v2', next);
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
    bgGrad.addColorStop(0, '#faf8f5'); bgGrad.addColorStop(1, '#f3efe9');
    g.fillStyle = bgGrad; g.fillRect(0, 0, 1200, 630);

    // Subtle warm golden-amber editorial glow
    const rad = g.createRadialGradient(920, 290, 20, 920, 290, 340);
    rad.addColorStop(0, 'rgba(217,119,6,0.18)'); rad.addColorStop(1, 'rgba(250,248,245,0)');
    g.fillStyle = rad; g.fillRect(0, 0, 1200, 630);

    // Editorial border frame
    g.strokeStyle = 'rgba(28,25,23,0.14)'; g.lineWidth = 2;
    g.strokeRect(28, 28, 1144, 574);

    // Brand label
    g.fillStyle = '#b45309'; g.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
    g.fillText('LIVE DNS & DELIVERABILITY SCORECARD · ENGINEER ABDULLAH BIN ZAFAR', 72, 96);

    // Domain title
    g.fillStyle = '#1c1917'; g.font = '800 58px "Plus Jakarta Sans", sans-serif';
    g.fillText(lastLiveAudit.domain, 72, 185);

    // Metrics
    g.fillStyle = '#44403c'; g.font = '600 26px "Lexend", "Plus Jakarta Sans", sans-serif';
    g.fillText(`Spoofing Risk: ${lastLiveAudit.risk}   ·   DMARC: p=${lastLiveAudit.dmarc}`, 72, 250);
    g.fillText(`SPF Lookups: ${lastLiveAudit.spfLookups}/10   ·   MX Records: ${lastLiveAudit.mxCount}`, 72, 296);

    // Circular score gauge
    const cx = 940, cy = 295, r = 125;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(28,25,23,0.10)'; g.lineWidth = 18; g.stroke();
    const col = lastLiveAudit.score >= 85 ? '#047857' : (lastLiveAudit.score >= 60 ? '#b45309' : '#dc2626');
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (lastLiveAudit.score / 100)));
    g.strokeStyle = col; g.lineWidth = 18; g.lineCap = 'round'; g.stroke();

    g.fillStyle = '#1c1917'; g.font = '800 72px "Plus Jakarta Sans", sans-serif'; g.textAlign = 'center';
    g.fillText(`${lastLiveAudit.score}`, cx, cy + 16);
    g.fillStyle = col; g.font = '700 24px "Plus Jakarta Sans", sans-serif';
    g.fillText(`GRADE ${lastLiveAudit.grade}`, cx, cy + 56);

    // Footer watermark
    g.textAlign = 'left'; g.fillStyle = '#78716c'; g.font = '500 19px monospace';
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
      { x: 0.18, y: 0.25, vx: 0.00018, vy: 0.00014, r: 0.42, cDark: 'rgba(245,158,11,0.14)', cLight: 'rgba(217,119,6,0.11)' },
      { x: 0.82, y: 0.20, vx: -0.00015, vy: 0.00019, r: 0.38, cDark: 'rgba(16,185,129,0.14)', cLight: 'rgba(4,120,87,0.08)' },
      { x: 0.55, y: 0.72, vx: 0.00013, vy: -0.00016, r: 0.36, cDark: 'rgba(234,88,12,0.11)', cLight: 'rgba(251,146,60,0.09)' }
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

  // Hydrate centralized Apify referral URL from data/site-config.json
  fetch(basePrefix + 'data/site-config.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (cfg && cfg.apifyReferralUrl) {
        document.querySelectorAll('[data-apify-ref]').forEach((el) => {
          el.setAttribute('href', cfg.apifyReferralUrl);
        });
      }
    })
    .catch(() => {});

  // Graceful monogram fallback if any external brand favicon is blocked offline
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && (img.classList.contains('entity-logo') || img.classList.contains('entity-logo-lg'))) {
      const span = document.createElement('span');
      const isLg = img.classList.contains('entity-logo-lg');
      span.className = 'monogram-badge' + (isLg ? ' monogram-badge-lg' : '');
      const lbl = (img.getAttribute('alt') || 'A').trim();
      span.textContent = lbl.slice(0, 2).toUpperCase();
      img.replaceWith(span);
    }
  }, true);

  // =========================================================================
  // 7. RAYCAST GLOBAL COMMAND PALETTE (Cmd+K / Ctrl+K + 203+ Dynamic pSEO Entities!)
  // =========================================================================
  const commands = [
    { title: 'Run AI Readiness & GEO Auditor (75+ AI Bots)', sub: 'Apify Store · 256 MB · v1.4.1', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/ai-readiness-geo-auditor?fpr=abz', '_blank') },
    { title: 'Run Email Verifier & Deliverability DNS Audit (142+ ESPs)', sub: 'Apify Store · 128 MB · v1.4.1', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/email-deliverability-dns-auditor?fpr=abz', '_blank') },
    { title: 'Run MCP OWASP & A2A Security Auditor', sub: 'Apify Store · 128 MB · v1.1.1', badge: 'Apify ↗', action: () => window.open('https://apify.com/engineer_abz/mcp-agent-endpoint-auditor?fpr=abz', '_blank') },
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
    trigger.innerHTML = `<span class="cmd-trigger-text">Search</span><kbd class="keycap">⌘K</kbd>`;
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
        <span>Engineer Abdullah Bin Zafar · 214+ Indexed Pages</span>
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
      '%c ENGINEER ABDULLAH BIN ZAFAR %c 128–256 MB Deterministic AI Search, DNS & MCP Security Suite ',
      'background:#b45309;color:#ffffff;font-weight:800;padding:4px 8px;border-radius:6px 0 0 6px;',
      'background:#faf8f5;color:#1c1917;font-weight:600;padding:4px 10px;border-radius:0 6px 6px 0;border:1px solid #d6d3d1;'
    );
    console.log(
      '%cInspecting the DOM? Nice. Now audit your own MCP endpoint or DNS zone:\n' +
      '  MCP Server: https://mcp.apify.com?tools=engineer_abz/ai-readiness-geo-auditor,engineer_abz/email-deliverability-dns-auditor,engineer_abz/mcp-agent-endpoint-auditor\n' +
      '  Apify Store: https://apify.com/engineer_abz',
      'color:#a1a1aa;font-family:monospace;font-size:12px;'
    );
  } catch (_) {}
})();
