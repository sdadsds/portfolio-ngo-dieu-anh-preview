/* ==========================================================================
   NGO DIEU ANH // KLAXON + RASMUS ADAPTED INTERACTIVE ENGINE
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. DIFFERENCE CROSSHAIR CURSOR (KLAXON)
     ------------------------------------------------------------------------ */
  function initCursor() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    cursor.id = "customCursor";
    cursor.innerHTML = `
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <line x1="14" y1="2" x2="14" y2="26"></line>
        <line x1="2" y1="14" x2="26" y2="14"></line>
        <circle cx="14" cy="14" r="5"></circle>
      </svg>`;
    document.body.appendChild(cursor);

    let mx = -100, my = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    });

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, [data-lightbox], .work-card")) {
        cursor.classList.add("is-active");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, [data-lightbox], .work-card")) {
        cursor.classList.remove("is-active");
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. NAV ACTIVE STATE, SCREEN SLIDE TRANSITIONS & KLAXON MENU OVERLAY
     ------------------------------------------------------------------------ */
  const NAV_SLIDE_STORAGE = "nda_nav_slide";
  const SCREEN_ORDER = {
    "": 0,
    "index.html": 0,
    "case-studies.html": 1,
    "case-study.html": 1.5,
    "services.html": 2,
    "about.html": 3,
    "contact.html": 4
  };

  function getScreenIndex(urlLike) {
    try {
      const u = new URL(urlLike, window.location.href);
      const file = (u.pathname.split("/").pop() || "index.html").toLowerCase();
      if (file === "case-studies.html") {
        const grp = u.searchParams.get("group");
        if (grp === "personal") return 1.4;
        return 1.0;
      }
      if (file === "case-study.html") {
        const proj = u.searchParams.get("project");
        if (proj === "vortex") return 1.15;
        if (proj === "vortex-web") return 1.3;
        return 1.6;
      }
      return file in SCREEN_ORDER ? SCREEN_ORDER[file] : 1;
    } catch {
      return 1;
    }
  }

  function resolveActiveNavKey() {
    const page = document.body.dataset.page || "home";
    if (page === "home") return "home";
    if (page === "about") return "about";
    if (page === "contact") return "contact";
    if (page === "services") return "services";
    const params = new URLSearchParams(window.location.search);
    const group = params.get("group");
    if (group === "personal") return "personal";
    if (group === "works") return "works";
    const project = params.get("project");
    if (project) {
      const match = DATA.caseStudies.find((c) => c.id === project);
      return match && match.group === "personal" ? "personal" : "works";
    }
    return "works";
  }

  function ensureSlideCurtain() {
    let curtain = $("#navSlideCurtain");
    if (!curtain) {
      curtain = document.createElement("div");
      curtain.id = "navSlideCurtain";
      curtain.className = "nav-slide-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = `
        <div class="nav-slide-curtain-inner">
          <span class="nav-slide-curtain-kicker">SCREEN TRANSITION //</span>
          <span class="nav-slide-curtain-title" id="navCurtainTitle">LOADING</span>
        </div>`;
      document.body.appendChild(curtain);
    }
    return curtain;
  }

  function playIncomingNavSlide() {
    let payload = null;
    try {
      const raw = sessionStorage.getItem(NAV_SLIDE_STORAGE);
      if (raw) {
        sessionStorage.removeItem(NAV_SLIDE_STORAGE);
        payload = JSON.parse(raw);
      }
    } catch {
      payload = null;
    }
    if (!payload || !payload.dir) return;

    const dir = payload.dir === "prev" ? "prev" : "next";
    const curtain = ensureSlideCurtain();
    const titleEl = $("#navCurtainTitle", curtain);
    if (titleEl) titleEl.textContent = (payload.label || "SCREEN").toUpperCase();

    document.documentElement.dataset.navDir = dir;
    document.documentElement.classList.add("is-nav-entering");
    curtain.className = "nav-slide-curtain hold-cover";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        curtain.className = `nav-slide-curtain exit-${dir}`;
      });
    });

    window.setTimeout(() => {
      document.documentElement.classList.remove("is-nav-entering");
      delete document.documentElement.dataset.navDir;
      curtain.className = "nav-slide-curtain";
    }, 620);
  }

  function updateActiveNavLinks(overrideKey) {
    const activeKey = overrideKey || resolveActiveNavKey();
    $$(".menu-big-link").forEach((a, idx) => {
      a.style.setProperty("--menu-i", String(idx));
      a.classList.toggle("active", a.dataset.nav === activeKey);
    });
    $$(".nav-bar-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === activeKey);
    });
  }

  function initNavigation() {
    updateActiveNavLinks();

    const toggler = $("#menuToggler");
    const overlay = $("#menuOverlay");
    const previewImg = $("#menuPreviewImg");
    if (!toggler || !overlay) return;

    function setOpen(open) {
      overlay.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggler.setAttribute("aria-expanded", String(open));
      overlay.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggler.addEventListener("click", () => {
      const open = !overlay.classList.contains("is-open");
      setOpen(open);
    });

    let isNavigating = false;
    function navigateWithSlide(link, label) {
      if (isNavigating) return;
      const targetUrl = new URL(link.href, window.location.href);
      const sameScreen =
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search;

      if (sameScreen) {
        setOpen(false);
        return;
      }

      isNavigating = true;
      const curIdx = getScreenIndex(window.location.href);
      const nextIdx = getScreenIndex(targetUrl.href);
      const dir = nextIdx < curIdx ? "prev" : "next";

      try {
        sessionStorage.setItem(NAV_SLIDE_STORAGE, JSON.stringify({ dir, label }));
      } catch {
        // Ignore storage quota errors
      }

      const curtain = ensureSlideCurtain();
      const titleEl = $("#navCurtainTitle", curtain);
      if (titleEl) titleEl.textContent = label.toUpperCase();

      document.documentElement.dataset.navDir = dir;
      curtain.className = `nav-slide-curtain prep-${dir}`;
      void curtain.offsetWidth;

      document.documentElement.classList.add("is-nav-exiting");
      curtain.className = "nav-slide-curtain is-cover";
      setOpen(false);

      window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 310);
    }

    $$(".menu-big-link", overlay).forEach((link) => {
      link.addEventListener("mouseenter", () => {
        if (previewImg && link.dataset.preview) {
          previewImg.src = link.dataset.preview;
        }
      });
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        const label = ($(".roll-main", link)?.textContent || link.textContent || "SCREEN").trim();
        navigateWithSlide(link, label);
      });
    });

    const brandLink = $("header.site-nav a.nav-brand");
    if (brandLink) {
      brandLink.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithSlide(brandLink, "HOME");
      });
    }

    $$("header.site-nav .nav-bar-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithSlide(link, link.textContent.trim() || "SCREEN");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) setOpen(false);
    });

    window.addEventListener("pageshow", (e) => {
      if (e.persisted) {
        isNavigating = false;
        document.documentElement.classList.remove("is-nav-exiting", "is-nav-entering");
        delete document.documentElement.dataset.navDir;
        const curtain = $("#navSlideCurtain");
        if (curtain) curtain.className = "nav-slide-curtain";
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. KLAXON HERO 3D MOUSE TILT
     ------------------------------------------------------------------------ */
  function initHeroTilt() {
    const stage = $("#heroStage");
    const plane = $("#heroTiltPlane");
    if (!stage || !plane || !window.matchMedia("(pointer: fine)").matches) return;

    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      plane.style.transform = `rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
    });

    stage.addEventListener("mouseleave", () => {
      plane.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
     4. RASMUS CHARACTER SCRAMBLE REVEAL ON SCROLL
     ------------------------------------------------------------------------ */
  function initScrambleHeadings() {
    const targets = $$(".scramble-target");
    if (!targets.length) return;

    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//";

    function runScramble(el) {
      if (el.dataset.scrambled === "1") return;
      el.dataset.scrambled = "1";
      const orig = el.dataset.text || el.textContent;
      el.dataset.text = orig;
      let frame = 0;
      const totalFrames = 14;

      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        el.textContent = orig
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "\n") return ch;
            if (idx / orig.length < progress) return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("");
        if (frame >= totalFrames) {
          el.textContent = orig;
          clearInterval(timer);
        }
      }, 28);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runScramble(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    targets.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  let lbEl = null;
  function openLightbox(src, caption) {
    if (!lbEl) {
      lbEl = document.createElement("div");
      lbEl.className = "lightbox";
      lbEl.innerHTML = `
        <div class="lightbox-inner">
          <div class="lightbox-bar">
            <span id="lbCap">PLATE PREVIEW</span>
            <button type="button" id="lbClose" class="mono" style="border:1px solid var(--crimson);padding:4px 10px;color:var(--crimson);">CLOSE [ESC]</button>
          </div>
          <div class="lightbox-img-wrap"><img id="lbImg" src="" alt=""></div>
        </div>`;
      document.body.appendChild(lbEl);
      $("#lbClose", lbEl).addEventListener("click", () => lbEl.classList.remove("open"));
      lbEl.addEventListener("click", (e) => {
        if (e.target === lbEl) lbEl.classList.remove("open");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lbEl.classList.remove("open");
      });
    }
    $("#lbImg", lbEl).src = src;
    $("#lbCap", lbEl).textContent = caption || "PLATE PREVIEW";
    lbEl.classList.add("open");
  }

  /* ------------------------------------------------------------------------
     6. RASMUS WORK CARD TEMPLATE & PAGES
     ------------------------------------------------------------------------ */
  function renderVortexGuidelineHTML() {
    const V = window.VORTEX_VECTORS;
    if (!V) return "";

    // Generate proportional 1X vector grid lines for SVG views
    function gridLines(x0, y0, w, h, step) {
      let out = "";
      for (let x = x0; x <= x0 + w + 0.1; x += step) {
        out += `<line x1="${x.toFixed(1)}" y1="${y0}" x2="${x.toFixed(1)}" y2="${(y0 + h).toFixed(1)}" />`;
      }
      for (let y = y0; y <= y0 + h + 0.1; y += step) {
        out += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${(x0 + w).toFixed(1)}" y2="${y.toFixed(1)}" />`;
      }
      return out;
    }

    // Scaled construction step: orbital height = 59.58 ≈ 4.5X => 1X ≈ 13.24
    const X = 13.24;
    const orbitalGrid = gridLines(46, -6, 17.5 * X, 6.2 * X, X);
    const fullGrid = gridLines(-14, -14, 620, 120, X);

    const ramps = [
      {
        label: "PRIMARY // P30",
        steps: [
          { n: "10", hex: "#2E0616", dark: true }, { n: "20", hex: "#5A0D2B", dark: true },
          { n: "30", hex: "#B31F59", dark: true, key: true }, { n: "40", hex: "#C23B70", dark: true },
          { n: "50", hex: "#CF5987", dark: false }, { n: "60", hex: "#DB799F", dark: false },
          { n: "70", hex: "#E69AB8", dark: false }, { n: "80", hex: "#F0BBD0", dark: false },
          { n: "90", hex: "#F9DCE7", dark: false }
        ]
      },
      {
        label: "SECONDARY // S70",
        steps: [
          { n: "10", hex: "#351D04", dark: true }, { n: "20", hex: "#62360A", dark: true },
          { n: "30", hex: "#8B4E10", dark: true }, { n: "40", hex: "#B16417", dark: true },
          { n: "50", hex: "#D47B20", dark: false }, { n: "60", hex: "#E98623", dark: false },
          { n: "70", hex: "#F79026", dark: false, key: true }, { n: "80", hex: "#FBB469", dark: false },
          { n: "90", hex: "#FDD8B0", dark: false }
        ]
      },
      {
        label: "TERTIARY // T10",
        steps: [
          { n: "10", hex: "#100F0F", dark: true, key: true }, { n: "20", hex: "#2A2828", dark: true },
          { n: "30", hex: "#444142", dark: true }, { n: "40", hex: "#5F5C5D", dark: true },
          { n: "50", hex: "#797677", dark: false }, { n: "60", hex: "#949192", dark: false },
          { n: "70", hex: "#AFACAE", dark: false }, { n: "80", hex: "#CAC8C9", dark: false },
          { n: "90", hex: "#E5E4E5", dark: false }
        ]
      }
    ];

    return `
      <div class="vortex-guide">
        <!-- 01. LOGO COMPARTMENTS & COMPLETION (NATIVE DARK VECTOR) -->
        <section class="vg-section">
          <div class="vg-head">
            <div>
              <span class="mono" style="font-size:0.68rem;color:#F79026;display:block;margin-bottom:4px;">01 // VECTOR ARCHITECTURE</span>
              <h2 class="display-lg" style="font-size:clamp(1.4rem,2.6vw,2.2rem);">COMPARTMENTS &amp; X-UNIT COMPLETION</h2>
            </div>
            <span class="mono" style="font-size:0.64rem;color:var(--ink-muted);">1X = TAGLINE CAP HEIGHT</span>
          </div>

          <div class="vg-compartments-grid">
            <div>
              <span class="mono" style="font-size:0.64rem;color:var(--ink-muted);display:block;margin-bottom:10px;">ORBITAL SYMBOL COMPARTMENT (13.5X × 4.5X)</span>
              <svg class="vg-svg-canvas" viewBox="42 -10 236 88" role="img" aria-label="Orbital Symbol X-Grid Construction">
                <g stroke="rgba(255,255,255,0.10)" stroke-width="0.6">${orbitalGrid}</g>
                <rect x="65.7" y="6" width="168.2" height="59.6" fill="none" stroke="rgba(247,144,38,0.65)" stroke-dasharray="2.5 2.5" stroke-width="0.9" />
                <path fill="#F3F3EF" d="${V.parts411[5]}${V.parts411[6]}" />
                <text x="150" y="75" text-anchor="middle" fill="#F79026" font-family="SF Mono, monospace" font-size="6.2">13.5X</text>
                <text x="53" y="38" text-anchor="middle" fill="#F79026" font-family="SF Mono, monospace" font-size="6.2" transform="rotate(-90 53 38)">4.5X</text>
              </svg>
            </div>
            <div>
              <span class="mono" style="font-size:0.64rem;color:var(--ink-muted);display:block;margin-bottom:10px;">WORDMARK STEMS &amp; 0.5X GUTTERS (V · R · T · E · X)</span>
              <svg class="vg-svg-canvas" viewBox="-12 -14 616 116" role="img" aria-label="Complete VORTEX Logo X-Grid Construction">
                <g stroke="rgba(255,255,255,0.08)" stroke-width="0.65">${fullGrid}</g>
                <path fill="#F3F3EF" d="${V.parts411[0]}${V.parts411[1]}${V.parts411[2]}${V.parts411[3]}${V.parts411[4]}" />
                <path fill="#F79026" d="${V.parts411[5]}${V.parts411[6]}" />
                <path fill="rgba(243,243,239,0.88)" d="${V.taglinePath}" />
                <line x1="-8" y1="78.8" x2="594" y2="78.8" stroke="#B31F59" stroke-width="0.9" stroke-dasharray="3 3" />
                <line x1="-8" y1="91.9" x2="594" y2="91.9" stroke="#B31F59" stroke-width="0.9" stroke-dasharray="3 3" />
                <text x="576" y="88" fill="#B31F59" font-family="SF Mono, monospace" font-size="8.5">1X</text>
              </svg>
            </div>
          </div>

          <div class="vg-specs-4">
            <div class="vg-spec-pill"><strong>UNIT X</strong><span>1 grid module equals the cap height of UNDERGROUND SOUND MOVEMENT</span></div>
            <div class="vg-spec-pill"><strong>ORBITAL 'O'</strong><span>13.5X wide × 4.5X high swirling twin-crescent aperture</span></div>
            <div class="vg-spec-pill"><strong>STEM WEIGHTS</strong><span>V (2X/1.5X) · R (6.5X/3.5X) · T (7X/2X) · E (6X/1.25X) · X (2.25X)</span></div>
            <div class="vg-spec-pill"><strong>INTER-STEM GAP</strong><span>0.5X horizontal gutter maintained between compartments</span></div>
          </div>
        </section>

        <!-- 02. SAFE SPACE PERIMETER (HIGH CONTRAST WHITE-ON-BLACK VECTOR) -->
        <section class="vg-section">
          <div class="vg-head">
            <div>
              <span class="mono" style="font-size:0.68rem;color:#F79026;display:block;margin-bottom:4px;">02 // PROTECTIVE MARGIN</span>
              <h2 class="display-lg" style="font-size:clamp(1.4rem,2.6vw,2.2rem);">SAFE SPACE PERIMETER</h2>
            </div>
            <div class="vg-tabs">
              <button type="button" class="vg-safe-btn is-active" data-safe-mode="full">FULL LOCKUP</button>
              <button type="button" class="vg-safe-btn" data-safe-mode="wordmark">WORDMARK ONLY</button>
            </div>
          </div>

          <div id="vgSafeStage">
            <svg class="vg-svg-canvas" viewBox="-46 -38 682 168" role="img" aria-label="VORTEX Logo Safe Space Perimeter">
              <rect x="-32" y="-26" width="654" height="144" fill="none" stroke="rgba(243,243,239,0.22)" stroke-width="1" />
              <rect x="0" y="0" width="590.21" height="91.88" fill="none" stroke="rgba(247,144,38,0.45)" stroke-dasharray="4 4" stroke-width="0.9" />
              <!-- 4 x 1X Safe-Space Corner Squares -->
              <rect x="-32" y="-26" width="32" height="26" fill="rgba(179,31,89,0.85)" />
              <rect x="590.21" y="-26" width="32" height="26" fill="rgba(179,31,89,0.85)" />
              <rect x="-32" y="91.88" width="32" height="26" fill="rgba(179,31,89,0.85)" />
              <rect x="590.21" y="91.88" width="32" height="26" fill="rgba(179,31,89,0.85)" />
              <!-- Full Bright Vector Lockup clearly visible on dark page -->
              <path id="vgSafeLogoPath" fill="#F3F3EF" d="${V.fullPath}" />
              <text x="-16" y="-10" text-anchor="middle" fill="#FFFFFF" font-family="SF Mono, monospace" font-size="9">X</text>
              <text x="606.2" y="108" text-anchor="middle" fill="#FFFFFF" font-family="SF Mono, monospace" font-size="9">X</text>
            </svg>
          </div>
          <p class="mono" style="font-size:0.68rem;color:var(--ink-muted);">MINIMUM 1X CLEARSPACE PERIMETER REQUIRED ON ALL SIDES — NO GRAPHICS OR TEXT MAY ENTER THE CRIMSON ZONE.</p>
        </section>

        <!-- 03. COLOR SCHEME & TINT SCALES -->
        <section class="vg-section">
          <div class="vg-head">
            <div>
              <span class="mono" style="font-size:0.68rem;color:#F79026;display:block;margin-bottom:4px;">03 // COLOR SYSTEM</span>
              <h2 class="display-lg" style="font-size:clamp(1.4rem,2.6vw,2.2rem);">COLOR SCHEME &amp; 10–90% TINT SCALES</h2>
            </div>
            <span class="mono" style="font-size:0.64rem;color:var(--ink-muted);">CLICK ANY CHIP TO COPY #HEX</span>
          </div>

          <div class="vg-swatches-3">
            <button type="button" class="vg-swatch-btn" data-copy-hex="#B31F59">
              <span class="vg-swatch-chip" style="background:#B31F59;"></span>
              <span><span class="vg-swatch-name">PRIMARY P30</span><span class="vg-swatch-hex">#B31F59 — SIGNAL BURGUNDY</span></span>
            </button>
            <button type="button" class="vg-swatch-btn" data-copy-hex="#F79026">
              <span class="vg-swatch-chip" style="background:#F79026;"></span>
              <span><span class="vg-swatch-name">SECONDARY S70</span><span class="vg-swatch-hex">#F79026 — ACID TANGERINE</span></span>
            </button>
            <button type="button" class="vg-swatch-btn" data-copy-hex="#100F0F">
              <span class="vg-swatch-chip" style="background:#100F0F;"></span>
              <span><span class="vg-swatch-name">TERTIARY T10</span><span class="vg-swatch-hex">#100F0F — OBSIDIAN VOID</span></span>
            </button>
          </div>

          <div class="vg-ramps-list">
            ${ramps
              .map(
                (r) => `
              <div class="vg-ramp-row">
                <span class="vg-ramp-lbl">${r.label}</span>
                <div class="vg-ramp-steps">
                  ${r.steps
                    .map(
                      (st) => `
                    <button type="button" class="vg-ramp-step ${st.key ? "is-key" : ""}" data-copy-hex="${st.hex}" style="background:${st.hex};color:${st.dark ? "#FFFFFF" : "#0B0B0C"};" title="Copy ${st.hex}">
                      <span>${st.n}${st.key ? " ★" : ""}</span>
                      <span>${st.hex}</span>
                    </button>`
                    )
                    .join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <!-- 04. LOGO COLORWAYS & 50% CHROMA CONTRAST (FLUSH DARK/COLOR VECTOR STRIPS) -->
        <section class="vg-section">
          <div class="vg-head">
            <div>
              <span class="mono" style="font-size:0.68rem;color:#F79026;display:block;margin-bottom:4px;">04 // REPRODUCTION MATRIX</span>
              <h2 class="display-lg" style="font-size:clamp(1.4rem,2.6vw,2.2rem);">APPROVED COLORWAYS &amp; CHROMA VALUE</h2>
            </div>
            <span class="mono" style="font-size:0.64rem;color:var(--ink-muted);">≥ 50% NEGATIVE / POSITIVE THRESHOLD</span>
          </div>

          <div class="vg-color-bands">
            <div class="vg-color-band" style="background:#B31F59;">
              <svg viewBox="${V.fullViewBox}" role="img" aria-label="Tangerine Lockup on Burgundy"><path fill="#F79026" d="${V.fullPath}"/></svg>
            </div>
            <div class="vg-color-band" style="background:#F79026;">
              <svg viewBox="${V.fullViewBox}" role="img" aria-label="Burgundy Lockup on Tangerine"><path fill="#B31F59" d="${V.fullPath}"/></svg>
            </div>
            <div class="vg-color-band is-dual" style="background:#100F0F;">
              <svg viewBox="${V.fullViewBox}" role="img" aria-label="Burgundy Lockup on Dark"><path fill="#B31F59" d="${V.fullPath}"/></svg>
              <svg viewBox="${V.fullViewBox}" role="img" aria-label="Tangerine Lockup on Dark"><path fill="#F79026" d="${V.fullPath}"/></svg>
            </div>
          </div>

          <div class="vg-chroma-grid">
            <div class="vg-chroma-panel">
              <div class="vg-chroma-stage is-negative">
                <svg viewBox="${V.fullViewBox}" role="img" aria-label="White Negative Logo on Dark"><path fill="#FFFFFF" d="${V.fullPath}"/></svg>
              </div>
              <div class="vg-chroma-scale">
                <span style="background:#FFFFFF;color:#0B0B0C;">0%</span>
                <span style="background:#CCCCCC;color:#0B0B0C;">20%</span>
                <span style="background:#999999;color:#0B0B0C;">30%</span>
                <span style="background:#666666;color:#FFFFFF;">40%</span>
                <span style="background:#4D4D4D;color:#FFFFFF;">50%</span>
              </div>
              <span class="vg-chroma-cap">NEGATIVE LOGO — REQUIRED ON BACKGROUNDS ≥ 50% DARK VALUE</span>
            </div>

            <div class="vg-chroma-panel">
              <div class="vg-chroma-stage is-positive">
                <svg viewBox="${V.fullViewBox}" role="img" aria-label="Black Positive Logo on Light"><path fill="#0B0B0C" d="${V.fullPath}"/></svg>
              </div>
              <div class="vg-chroma-scale">
                <span style="background:#0B0B0C;color:#FFFFFF;">0%</span>
                <span style="background:#333333;color:#FFFFFF;">20%</span>
                <span style="background:#666666;color:#FFFFFF;">30%</span>
                <span style="background:#999999;color:#0B0B0C;">40%</span>
                <span style="background:#B3B3B3;color:#0B0B0C;">50%</span>
              </div>
              <span class="vg-chroma-cap">POSITIVE LOGO — REQUIRED ON BACKGROUNDS ≥ 50% LIGHT VALUE</span>
            </div>
          </div>
        </section>
      </div>`;
  }

  const BEYBLADE_WING_SVG = `<svg class="beyblade-wing-svg" viewBox="0 0 492.61 712" aria-hidden="true"><path d="M492.03 453.24L343.73 710.07C343.48 710.59,342.64 710.39,342.64 709.75L342.64 534.42C342.64 531.98,342.58 529.54,342.45 527.10C342.19 522.22,341.74 517.33,341.04 512.58C340.46 508.41,339.69 504.30,338.73 500.25C337.83 496.14,336.73 492.16,335.45 488.24C334.87 486.25,334.17 484.32,333.46 482.40C317.98 440.07,284.26 406.35,241.94 390.87C240.01 390.17,238.08 389.46,236.09 388.88C232.17 387.60,228.19 386.51,224.08 385.61C220.04 384.64,215.93 383.87,211.75 383.30C207.00 382.59,202.12 382.14,197.24 381.88C194.80 381.75,192.36 381.69,189.91 381.69L183.37 381.69C182.40 381.69,181.44 381.75,180.47 381.88C164.48 383.49,151.77 396.21,150.16 412.20C150.03 413.16,149.97 414.12,149.97 415.09L149.97 712.00L0.00 452.27C83.05 450.86,149.97 383.04,149.97 299.61L149.97 293.06C149.97 292.10,149.90 291.13,149.77 290.17C148.17 274.18,135.45 261.46,119.46 259.86C118.50 259.73,117.53 259.66,116.57 259.66L1.09 259.66C0.64 259.66,0.39 259.15,0.58 258.76L148.88 1.93C149.13 1.41,149.97 1.61,149.97 2.25L149.97 177.58C149.97 180.02,150.03 182.46,150.16 184.90C150.42 189.79,150.87 194.67,151.57 199.42C152.15 203.59,152.92 207.70,153.88 211.75C154.85 215.80,155.94 219.84,157.16 223.76C157.74 225.75,158.44 227.68,159.15 229.61C174.63 271.93,208.35 305.65,250.67 321.13C252.60 321.83,254.53 322.54,256.52 323.12C260.44 324.34,264.48 325.43,268.53 326.39C272.57 327.36,276.68 328.13,280.86 328.70C285.61 329.41,290.49 329.86,295.37 330.12C297.81 330.25,300.25 330.31,302.70 330.31L309.24 330.31C310.21 330.31,311.17 330.25,312.14 330.12C328.13 328.51,340.84 315.80,342.45 299.80C342.58 298.84,342.64 297.88,342.64 296.91L342.64 0.00L492.61 259.73C409.57 261.14,342.64 328.96,342.64 412.39L342.64 418.94C342.64 419.90,342.71 420.87,342.84 421.83C344.44 437.82,357.16 450.54,373.15 452.15C374.11 452.27,375.08 452.34,376.04 452.34L491.52 452.34C491.97 452.34,492.22 452.85,492.03 453.24Z"/></svg>`;

  function renderBeybladeSpecimenHTML() {
    const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
    const makeCells = (isItalic) =>
      alphabet
        .map(
          (ch) => `
          <div class="beyblade-glyph-cell ${isItalic ? "is-italic" : ""}">
            <span class="beyblade-glyph-char">${ch}</span>
            <span class="beyblade-glyph-meta">${ch} // U+00${ch.charCodeAt(0).toString(16).toUpperCase()}</span>
          </div>`
        )
        .join("");

    return `
      <div class="beyblade-specimen-sheet">
        <div>
          <div class="beyblade-sec-head">
            <span class="beyblade-sec-kicker">01 // LIVE TYPE TESTER — TYPE ANY LOWERCASE LETTERS BELOW</span>
            <span class="beyblade-sec-kicker">BEYBLADE DISPLAY @FONT-FACE</span>
          </div>
          <div class="beyblade-controls-bar">
            <div class="beyblade-cut-group" id="beybladeCutGroup">
              <button type="button" class="beyblade-cut-btn is-active" data-cut="normal">REGULAR</button>
              <button type="button" class="beyblade-cut-btn" data-cut="italic">ITALIC</button>
            </div>
            <label class="beyblade-slider-lbl">
              SIZE <span id="beybladeSizeVal">74PX</span>
              <input type="range" id="beybladeSizeSlider" min="28" max="132" step="2" value="74" />
            </label>
            <label class="beyblade-slider-lbl">
              TRACKING <span id="beybladeTrackVal">0.01EM</span>
              <input type="range" id="beybladeTrackSlider" min="-0.04" max="0.14" step="0.01" value="0.01" />
            </label>
          </div>
          <textarea id="beybladeTesterInput" class="beyblade-tester-input" rows="2" spellcheck="false" placeholder="type here in beyblade...">aerodynamic blade display</textarea>
        </div>

        <div>
          <div class="beyblade-sec-head">
            <span class="beyblade-sec-kicker">02 // CHARACTER SET — REGULAR CUT (A–Z)</span>
            <span class="beyblade-sec-kicker">26 LETTERS + BLADE WING CREST</span>
          </div>
          <div class="beyblade-glyph-grid">
            ${makeCells(false)}
            <div class="beyblade-glyph-cell">
              <span class="beyblade-glyph-char" style="width:44px;">${BEYBLADE_WING_SVG}</span>
              <span class="beyblade-glyph-meta">CREST // *</span>
            </div>
          </div>
        </div>

        <div>
          <div class="beyblade-sec-head">
            <span class="beyblade-sec-kicker">03 // CHARACTER SET — ITALIC CUT (A–Z)</span>
            <span class="beyblade-sec-kicker">SLANTED KINETIC SET</span>
          </div>
          <div class="beyblade-glyph-grid">
            ${makeCells(true)}
            <div class="beyblade-glyph-cell">
              <span class="beyblade-glyph-char" style="width:44px;">${BEYBLADE_WING_SVG}</span>
              <span class="beyblade-glyph-meta">CREST // *</span>
            </div>
          </div>
        </div>

        <div>
          <div class="beyblade-sec-head">
            <span class="beyblade-sec-kicker">04 // EXAMPLE TEXTS ON PLAIN PAPER</span>
            <span class="beyblade-sec-kicker">MULTI-SCALE SETTINGS</span>
          </div>
          <div class="beyblade-examples-list">
            <div class="beyblade-example-row">
              <span class="beyblade-example-spec">DISPLAY HEADLINE // REGULAR 88PX</span>
              <p class="beyblade-example-sample" style="font-size:clamp(2.4rem,6vw,5.4rem);line-height:0.98;">ngo dieu anh</p>
            </div>
            <div class="beyblade-example-row">
              <span class="beyblade-example-spec">SLANTED TITLE // ITALIC 58PX</span>
              <p class="beyblade-example-sample" style="font-style:italic;font-size:clamp(1.9rem,4.4vw,3.6rem);line-height:1.04;">vortex studio records hanoi</p>
            </div>
            <div class="beyblade-example-row">
              <span class="beyblade-example-spec">ALPHABET PANGRAM // REGULAR 38PX</span>
              <p class="beyblade-example-sample" style="font-size:clamp(1.4rem,2.8vw,2.35rem);line-height:1.22;">sphinx of black quartz judge my vow</p>
            </div>
            <div class="beyblade-example-row">
              <span class="beyblade-example-spec">EDITORIAL SETTING // ITALIC 28PX</span>
              <p class="beyblade-example-sample" style="font-style:italic;font-size:clamp(1.15rem,2vw,1.7rem);line-height:1.35;">modular stems with blade sharp diagonal spurs built for record sleeves and poster headlines.</p>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderVortexWebShowcaseHTML(cs) {
    const a = cs.webAssets || {};
    const scenes = [
      {
        num: "01",
        tag: "HERO & WORDMARK ENTRY",
        viewport: "DESKTOP 1440×900",
        title: "INVERTED X-RAY ATMOSPHERE",
        sub: "Fullscreen monochrome crowd field paired with geometric VORTEX wordmark & live Copenhagen studio clock.",
        type: "single",
        src: a.hero,
        motion: "zoom-out"
      },
      {
        num: "02",
        tag: "SCROLL CHOREOGRAPHY",
        viewport: "DESKTOP 1440×900",
        title: "WE RECORD THE NIGHT",
        sub: "Signal Architecture editorial grid — heavy Akira Expanded display statements grounded in analog photography.",
        type: "single",
        src: a.manifesto,
        motion: "pan-up"
      },
      {
        num: "03",
        tag: "NAVIGATION ARCHITECTURE",
        viewport: "FULLSCREEN OVERLAY",
        title: "BLUEPRINT HAIRLINE MENU",
        sub: "Zero-clutter architectural route drawer linking Recordings, Artists, Merchandise, About & Newsletter.",
        type: "single",
        src: a.menu,
        motion: "zoom-in"
      },
      {
        num: "04",
        tag: "INTERACTIVE CATALOGUE",
        viewport: "WEB AUDIO // 6 MASTERS",
        title: "RECORDINGS & ARTIST ROSTER",
        sub: "Built-in track previewer (VTX-001 — VTX-006) with format filtering and resident hardware artist profiles.",
        type: "split",
        srcLeft: a.recordings,
        srcRight: a.artists,
        motion: "split-glide"
      },
      {
        num: "05",
        tag: "LIVE ROOMS & PHYSICAL EDITIONS",
        viewport: "TACTILE TEXTURE SYSTEM",
        title: "BUNKER LIVE & OBJECTS OF NOISE",
        sub: "Shrink-wrap and bubble-wrap background textures framing touring dates, vinyl test pressings, and zines.",
        type: "split",
        srcLeft: a.events,
        srcRight: a.editions,
        motion: "split-glide"
      },
      {
        num: "06",
        tag: "FLUID MOBILE SYSTEM",
        viewport: "MOBILE 390×844",
        title: "TOUCH-READY AT EVERY SCALE",
        sub: "Full feature parity from 1440px studio displays down to 390px handsets with persistent route footer.",
        type: "mobile-trio",
        m1: a.mobileHome,
        m2: a.mobileRecordings,
        m3: a.mobileMerch,
        motion: "trio-rise"
      }
    ];

    const displayScreens = [
      { id: "hero", label: "01 HERO", url: "vortex.records.studio/", src: a.hero, caption: "Landing hero with inverted x-ray crowd, orbital icon, and architectural footer wordmark." },
      { id: "manifesto", label: "02 MANIFESTO", url: "vortex.records.studio/#signal", src: a.manifesto, caption: "Signal Architecture manifesto band with Copenhagen live telemetry clock and high-contrast photography." },
      { id: "menu", label: "03 MENU GRID", url: "vortex.records.studio/#menu", src: a.menu, caption: "Fullscreen architectural route drawer separated by razor-thin structural rules." },
      { id: "recordings", label: "04 RECORDINGS", url: "vortex.records.studio/#recordings", src: a.recordings, caption: "Interactive catalogue (VTX-001 — VTX-006) featuring live Web Audio preview deck and format filters." },
      { id: "artists", label: "05 ARTISTS", url: "vortex.records.studio/#artists", src: a.artists, caption: "Resident roster & touring hardware units across Copenhagen, Berlin, and Milan." },
      { id: "merch", label: "06 MERCHANDISE", url: "vortex.records.studio/#merchandise", src: a.merch, caption: "Small-batch physical editions on tactile bubble-wrap obsidian with live edition bag counter." }
    ];

    const contactPlates = [
      { code: "PLATE 01", route: "/HOME", title: "X-Ray Hero Landing", src: a.hero },
      { code: "PLATE 02", route: "/SIGNAL", title: "We Record The Night", src: a.manifesto },
      { code: "PLATE 03", route: "/MENU", title: "Fullscreen Grid Drawer", src: a.menu },
      { code: "PLATE 04", route: "/RECORDINGS", title: "Web Audio Vinyl Deck", src: a.recordings },
      { code: "PLATE 05", route: "/LIVE", title: "Bunker Live Events", src: a.events },
      { code: "PLATE 06", route: "/MERCH", title: "Physical Editions Store", src: a.merch }
    ];

    const renderSceneInner = (s) => {
      if (s.type === "split") {
        return `
          <div class="reel-split-stage">
            <div class="reel-split-pane"><img src="${s.srcLeft}" alt="${s.title} left frame" /></div>
            <div class="reel-split-pane"><img src="${s.srcRight}" alt="${s.title} right frame" /></div>
          </div>`;
      }
      if (s.type === "mobile-trio") {
        return `
          <div class="reel-mobile-trio">
            <div class="reel-phone-card is-left"><img src="${s.m1}" alt="Vortex mobile hero" /></div>
            <div class="reel-phone-card is-center"><img src="${s.m2}" alt="Vortex mobile recordings" /></div>
            <div class="reel-phone-card is-right"><img src="${s.m3}" alt="Vortex mobile merch" /></div>
          </div>`;
      }
      return `<img class="reel-frame-img" src="${s.src}" alt="${s.title}" />`;
    };

    return `
      <div class="vw-showcase">
        <!-- 01 // INTERACTIVE SITE SHOWREEL -->
        <section class="vw-block" id="vortexShowreelSection">
          <div class="vw-section-head">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:6px;">01 // MOTION SHOWREEL — 6-CHAPTER INTERFACE REEL</span>
              <h2 class="display-lg" style="font-size:clamp(1.7rem,3.6vw,3.1rem);">VORTEX SITE SHOWREEL</h2>
            </div>
            <div class="vw-spec-tags">
              <span>16:9 CINEMA</span>
              <span>30S LOOP</span>
              <span>REAL SITE CAPTURES</span>
            </div>
          </div>

          <div class="reel-shell" id="vortexShowreel" data-playing="true">
            <div class="reel-stage">
              <div class="reel-hud-top">
                <div class="reel-hud-left">
                  <span class="reel-rec-dot" aria-hidden="true"></span>
                  <span>REEL // VTX-WEB-2024</span>
                  <span class="reel-hud-sep">/</span>
                  <span id="reelChapterBadge">CH 01 / 06</span>
                </div>
                <div class="reel-hud-right">
                  <span id="reelViewportBadge">${scenes[0].viewport}</span>
                  <span class="reel-hud-sep">/</span>
                  <span id="reelTimecode" class="reel-timecode">00:00:00</span>
                </div>
              </div>

              <div class="reel-viewport">
                ${scenes
                  .map(
                    (s, i) => `
                  <div class="reel-scene reel-motion-${s.motion} ${i === 0 ? "is-active" : ""}" data-scene="${i}">
                    ${renderSceneInner(s)}
                  </div>`
                  )
                  .join("")}
                <div class="reel-vignette" aria-hidden="true"></div>
                <div class="reel-scanlines" aria-hidden="true"></div>
              </div>

              <div class="reel-lower-third">
                <div class="reel-lt-meta">
                  <span id="reelSceneNum" class="reel-lt-num">01</span>
                  <span id="reelSceneTag" class="reel-lt-tag">${scenes[0].tag}</span>
                </div>
                <h3 id="reelSceneTitle" class="reel-lt-title">${scenes[0].title}</h3>
                <p id="reelSceneSub" class="reel-lt-sub">${scenes[0].sub}</p>
              </div>
            </div>

            <div class="reel-scrubber" role="tablist" aria-label="Showreel chapters">
              ${scenes
                .map(
                  (s, i) => `
                <button type="button" class="reel-seg ${i === 0 ? "is-active" : ""}" data-reel-jump="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
                  <span class="reel-seg-bar"><span class="reel-seg-fill"></span></span>
                  <span class="reel-seg-label">${s.num} ${s.tag.split(" ")[0]}</span>
                </button>`
                )
                .join("")}
            </div>

            <div class="reel-controls">
              <div class="reel-ctrl-group">
                <button type="button" class="win-ctrl-btn active" id="reelPlayToggle">PAUSE ❚❚</button>
                <button type="button" class="win-ctrl-btn" id="reelPrevBtn">← PREV</button>
                <button type="button" class="win-ctrl-btn" id="reelNextBtn">NEXT →</button>
              </div>
              <div class="reel-eq" id="reelEqBars" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
              <div class="reel-ctrl-group">
                <button type="button" class="win-ctrl-btn" id="reelSpeedBtn">1.0× SPEED</button>
                <button type="button" class="win-ctrl-btn" id="reelAudioBtn">PULSE: OFF</button>
                <button type="button" class="win-ctrl-btn" id="reelFsBtn">FULLSCREEN ⛶</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 02 // INTERACTIVE STUDIO DISPLAY MOCKUP -->
        <section class="vw-block" id="vortexMockups">
          <div class="vw-section-head">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:6px;">02 // HARDWARE MOCKUP — INTERACTIVE DESKTOP DISPLAY</span>
              <h2 class="display-lg" style="font-size:clamp(1.7rem,3.6vw,3.1rem);">STUDIO MONITOR SHOWCASE</h2>
            </div>
            <div class="vw-display-tabs" role="tablist" aria-label="Switch mockup screen">
              ${displayScreens
                .map(
                  (sc, i) => `
                <button type="button" class="vw-tab-btn ${i === 0 ? "is-active" : ""}" data-mockup-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">${sc.label}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="vw-studio-stage">
            <div class="vw-monitor-bezel">
              <div class="vw-monitor-chrome">
                <span class="live-browser-dots" aria-hidden="true"><span class="is-red"></span><span></span><span></span></span>
                <span class="vw-monitor-url" id="vwMonitorUrl">${displayScreens[0].url}</span>
                <span class="vw-monitor-res">1440 × 900 // RETINA</span>
              </div>
              <figure class="vw-monitor-screen" id="vwMonitorFigure" data-lightbox="${displayScreens[0].src}" data-caption="Vortex Website — ${displayScreens[0].label}">
                <img id="vwMonitorImg" src="${displayScreens[0].src}" alt="Vortex desktop display mockup" />
              </figure>
            </div>
            <div class="vw-monitor-stand" aria-hidden="true">
              <div class="vw-stand-neck"></div>
              <div class="vw-stand-foot"></div>
            </div>
            <div class="vw-monitor-caption-row">
              <span class="mono" style="color:var(--crimson);">ACTIVE SCREEN //</span>
              <p id="vwMonitorCaption">${displayScreens[0].caption}</p>
              <span class="mono" style="color:var(--ink-muted);">CLICK SCREEN TO ZOOM ↗</span>
            </div>
          </div>
        </section>

        <!-- 03 // CONCRETE EDITORIAL RESPONSIVE SPREAD (DESKTOP + DUAL MOBILE) -->
        <section class="vw-block">
          <div class="vw-concrete-spread">
            <div class="vw-concrete-head">
              <div>
                <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:6px;">03 // MULTI-DEVICE COMPOSITION — DESKTOP + HANDSET</span>
                <h3 class="display-lg" style="color:var(--ink-dark);font-size:clamp(1.6rem,3.2vw,2.7rem);">RESPONSIVE SYSTEM IN CONTEXT</h3>
              </div>
              <span class="mono" style="font-size:0.7rem;color:var(--ink-dark-muted);">1440PX STUDIO // 390PX MOBILE</span>
            </div>

            <div class="vw-trio-composition">
              <figure class="vw-comp-desktop" data-lightbox="${a.editions}" data-caption="Vortex Website — Objects of Noise (Desktop 1440px)">
                <div class="vw-mini-chrome"><span></span><span></span><span></span><em>VORTEX // OBJECTS OF NOISE</em></div>
                <img src="${a.editions}" alt="Vortex physical editions desktop mockup" loading="lazy" />
              </figure>

              <div class="vw-comp-phones">
                <figure class="vw-phone-shell is-front" data-lightbox="${a.mobileHome}" data-caption="Vortex Website — Mobile Landing Hero (390px)">
                  <div class="vw-phone-notch" aria-hidden="true"></div>
                  <img src="${a.mobileHome}" alt="Vortex mobile hero screen" loading="lazy" />
                </figure>
                <figure class="vw-phone-shell is-back" data-lightbox="${a.mobileRecordings}" data-caption="Vortex Website — Mobile Recordings Deck (390px)">
                  <div class="vw-phone-notch" aria-hidden="true"></div>
                  <img src="${a.mobileRecordings}" alt="Vortex mobile recordings screen" loading="lazy" />
                </figure>
              </div>
            </div>

            <div class="vw-concrete-specs">
              <div><span>BREAKPOINT 01</span><strong>1440PX — EDITORIAL WIDESCREEN</strong></div>
              <div><span>BREAKPOINT 02</span><strong>768PX — FLUID COLLAPSED GRID</strong></div>
              <div><span>BREAKPOINT 03</span><strong>390PX — TOUCH-OPTIMIZED HANDSET</strong></div>
            </div>
          </div>
        </section>

        <!-- 04 // MOBILE FLOW SEQUENCE (3-UP HANDSETS) -->
        <section class="vw-block">
          <div class="vw-section-head">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:6px;">04 // MOBILE UX SEQUENCE — 390×844PX</span>
              <h2 class="display-lg" style="font-size:clamp(1.7rem,3.4vw,2.8rem);">MOBILE FLOW MOCKUPS</h2>
            </div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">CLICK ANY DEVICE TO INSPECT</span>
          </div>

          <div class="vw-mobile-row">
            <article class="vw-mobile-col">
              <figure class="vw-phone-shell" data-lightbox="${a.mobileHome}" data-caption="Mobile 01 — X-Ray Landing Hero (390px)">
                <div class="vw-phone-notch" aria-hidden="true"></div>
                <img src="${a.mobileHome}" alt="Vortex mobile hero" loading="lazy" />
              </figure>
              <div class="vw-mobile-meta">
                <span>01 // ENTRY</span>
                <strong>HERO &amp; CONTACT METADATA</strong>
              </div>
            </article>

            <article class="vw-mobile-col is-elevated">
              <figure class="vw-phone-shell" data-lightbox="${a.mobileRecordings}" data-caption="Mobile 02 — Recordings & Web Audio Deck (390px)">
                <div class="vw-phone-notch" aria-hidden="true"></div>
                <img src="${a.mobileRecordings}" alt="Vortex mobile recordings" loading="lazy" />
              </figure>
              <div class="vw-mobile-meta">
                <span>02 // AUDIO</span>
                <strong>CATALOGUE &amp; TRACK DECK</strong>
              </div>
            </article>

            <article class="vw-mobile-col">
              <figure class="vw-phone-shell" data-lightbox="${a.mobileMerch}" data-caption="Mobile 03 — Small-Batch Merchandise Store (390px)">
                <div class="vw-phone-notch" aria-hidden="true"></div>
                <img src="${a.mobileMerch}" alt="Vortex mobile merchandise" loading="lazy" />
              </figure>
              <div class="vw-mobile-meta">
                <span>03 // STORE</span>
                <strong>EDITIONS &amp; BAG DRAWER</strong>
              </div>
            </article>
          </div>
        </section>

        <!-- 05 // 6-SCREEN ARCHITECTURE CONTACT SHEET -->
        <section class="vw-block">
          <div class="vw-section-head">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:6px;">05 // INTERFACE CONTACT SHEET — FULL SITE ARCHITECTURE</span>
              <h2 class="display-lg" style="font-size:clamp(1.7rem,3.4vw,2.8rem);">6-VIEW SCREEN ARCHIVE</h2>
            </div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">PLATES 01 — 06 // ZOOMABLE</span>
          </div>

          <div class="vw-contact-grid">
            ${contactPlates
              .map(
                (p) => `
              <figure class="vw-contact-card" data-lightbox="${p.src}" data-caption="${p.code} — ${p.title} (${p.route})">
                <div class="vw-contact-top">
                  <span>${p.code}</span>
                  <span class="vw-contact-route">${p.route}</span>
                </div>
                <div class="vw-contact-img-wrap">
                  <img src="${p.src}" alt="${p.title}" loading="lazy" />
                </div>
                <figcaption class="vw-contact-cap">
                  <strong>${p.title}</strong>
                  <span>ZOOM ↗</span>
                </figcaption>
              </figure>`
              )
              .join("")}
          </div>
        </section>
      </div>`;
  }

  function initVortexWebShowcase(root, cs) {
    const reel = $("#vortexShowreel", root);
    if (!reel || !cs.webAssets) return;
    const a = cs.webAssets;

    const scenesMeta = [
      { num: "01", tag: "HERO & WORDMARK ENTRY", viewport: "DESKTOP 1440×900", title: "INVERTED X-RAY ATMOSPHERE", sub: "Fullscreen monochrome crowd field paired with geometric VORTEX wordmark & live Copenhagen studio clock." },
      { num: "02", tag: "SCROLL CHOREOGRAPHY", viewport: "DESKTOP 1440×900", title: "WE RECORD THE NIGHT", sub: "Signal Architecture editorial grid — heavy Akira Expanded display statements grounded in analog photography." },
      { num: "03", tag: "NAVIGATION ARCHITECTURE", viewport: "FULLSCREEN OVERLAY", title: "BLUEPRINT HAIRLINE MENU", sub: "Zero-clutter architectural route drawer linking Recordings, Artists, Merchandise, About & Newsletter." },
      { num: "04", tag: "INTERACTIVE CATALOGUE", viewport: "WEB AUDIO // 6 MASTERS", title: "RECORDINGS & ARTIST ROSTER", sub: "Built-in track previewer (VTX-001 — VTX-006) with format filtering and resident hardware artist profiles." },
      { num: "05", tag: "LIVE ROOMS & PHYSICAL EDITIONS", viewport: "TACTILE TEXTURE SYSTEM", title: "BUNKER LIVE & OBJECTS OF NOISE", sub: "Shrink-wrap and bubble-wrap background textures framing touring dates, vinyl test pressings, and zines." },
      { num: "06", tag: "FLUID MOBILE SYSTEM", viewport: "MOBILE 390×844", title: "TOUCH-READY AT EVERY SCALE", sub: "Full feature parity from 1440px studio displays down to 390px handsets with persistent route footer." }
    ];

    const sceneEls = $$(".reel-scene", reel);
    const segBtns = $$(".reel-seg", reel);
    const segFills = $$(".reel-seg-fill", reel);
    const playBtn = $("#reelPlayToggle", reel);
    const prevBtn = $("#reelPrevBtn", reel);
    const nextBtn = $("#reelNextBtn", reel);
    const speedBtn = $("#reelSpeedBtn", reel);
    const audioBtn = $("#reelAudioBtn", reel);
    const fsBtn = $("#reelFsBtn", reel);
    const eqBars = $("#reelEqBars", reel);

    const elChapter = $("#reelChapterBadge", reel);
    const elViewport = $("#reelViewportBadge", reel);
    const elTimecode = $("#reelTimecode", reel);
    const elNum = $("#reelSceneNum", reel);
    const elTag = $("#reelSceneTag", reel);
    const elTitle = $("#reelSceneTitle", reel);
    const elSub = $("#reelSceneSub", reel);

    const SCENE_DURATION = 5000;
    const TOTAL_SCENES = sceneEls.length;
    let currentScene = 0;
    let sceneElapsed = 0;
    let playing = true;
    let speed = 1;
    let lastTs = performance.now();

    // Optional subtle Web Audio 132 BPM pulse (off by default)
    let audioCtx = null;
    let pulseOn = false;
    let pulseTimer = null;
    let stepIdx = 0;

    function triggerPulseStep() {
      if (!audioCtx || !pulseOn || !playing || !reel.isConnected) return;
      const now = audioCtx.currentTime;
      // Soft sub-bass thump on downbeats, crisp quiet metallic tick on offbeats
      if (stepIdx % 2 === 0) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } else {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1400, now);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.04);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      }
      stepIdx = (stepIdx + 1) % 8;
    }

    function stopPulse() {
      pulseOn = false;
      if (pulseTimer) {
        clearInterval(pulseTimer);
        pulseTimer = null;
      }
      if (audioBtn) {
        audioBtn.textContent = "PULSE: OFF";
        audioBtn.classList.remove("active");
      }
    }

    function formatTimecode(totalMs) {
      const totalSec = Math.floor(totalMs / 1000);
      const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
      const secs = String(totalSec % 60).padStart(2, "0");
      const frames = String(Math.floor(((totalMs % 1000) / 1000) * 24)).padStart(2, "0");
      return `${mins}:${secs}:${frames}`;
    }

    function activateScene(idx, resetTime = true) {
      currentScene = (idx + TOTAL_SCENES) % TOTAL_SCENES;
      if (resetTime) sceneElapsed = 0;

      sceneEls.forEach((el, i) => {
        el.classList.toggle("is-active", i === currentScene);
      });
      segBtns.forEach((btn, i) => {
        btn.classList.toggle("is-active", i === currentScene);
        btn.setAttribute("aria-selected", i === currentScene ? "true" : "false");
        if (segFills[i]) {
          segFills[i].style.width = i < currentScene ? "100%" : "0%";
        }
      });

      const meta = scenesMeta[currentScene];
      if (elChapter) elChapter.textContent = `CH ${meta.num} / 0${TOTAL_SCENES}`;
      if (elViewport) elViewport.textContent = meta.viewport;
      if (elNum) elNum.textContent = meta.num;
      if (elTag) elTag.textContent = meta.tag;
      if (elTitle) elTitle.textContent = meta.title;
      if (elSub) elSub.textContent = meta.sub;
    }

    function setPlaying(nextState) {
      playing = nextState;
      reel.dataset.playing = String(playing);
      if (playBtn) {
        playBtn.textContent = playing ? "PAUSE ❚❚" : "PLAY ▶";
        playBtn.classList.toggle("active", playing);
      }
      if (eqBars) eqBars.classList.toggle("is-paused", !playing);
    }

    playBtn?.addEventListener("click", () => setPlaying(!playing));
    prevBtn?.addEventListener("click", () => activateScene(currentScene - 1, true));
    nextBtn?.addEventListener("click", () => activateScene(currentScene + 1, true));

    speedBtn?.addEventListener("click", () => {
      speed = speed === 1 ? 1.5 : 1;
      speedBtn.textContent = `${speed.toFixed(1)}× SPEED`;
      speedBtn.classList.toggle("active", speed > 1);
    });

    audioBtn?.addEventListener("click", () => {
      if (pulseOn) {
        stopPulse();
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") audioCtx.resume();
        pulseOn = true;
        audioBtn.textContent = "PULSE: ON ♪";
        audioBtn.classList.add("active");
        if (!playing) setPlaying(true);
        triggerPulseStep();
        pulseTimer = setInterval(triggerPulseStep, 227);
      } catch {
        stopPulse();
      }
    });

    fsBtn?.addEventListener("click", () => {
      const isExpanded = reel.classList.toggle("is-expanded");
      fsBtn.textContent = isExpanded ? "EXIT ✕" : "FULLSCREEN ⛶";
      fsBtn.classList.toggle("active", isExpanded);
      document.body.style.overflow = isExpanded ? "hidden" : "";
    });

    segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateScene(Number(btn.dataset.reelJump) || 0, true);
      });
    });

    function tick(now) {
      if (!reel.isConnected) {
        stopPulse();
        if (audioCtx && audioCtx.state !== "closed") {
          audioCtx.close().catch(() => {});
        }
        return;
      }
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) {
        sceneElapsed += dt * speed;
        if (sceneElapsed >= SCENE_DURATION) {
          activateScene(currentScene + 1, true);
        } else if (segFills[currentScene]) {
          segFills[currentScene].style.width = `${Math.min(100, (sceneElapsed / SCENE_DURATION) * 100).toFixed(2)}%`;
        }
        if (elTimecode) {
          elTimecode.textContent = formatTimecode(currentScene * SCENE_DURATION + sceneElapsed);
        }
      }
      requestAnimationFrame(tick);
    }

    activateScene(0, true);
    requestAnimationFrame(tick);

    // Interactive Desktop Studio Display screen switcher
    const displayScreens = [
      { label: "01 HERO", url: "vortex.records.studio/", src: a.hero, caption: "Landing hero with inverted x-ray crowd, orbital icon, and architectural footer wordmark." },
      { label: "02 MANIFESTO", url: "vortex.records.studio/#signal", src: a.manifesto, caption: "Signal Architecture manifesto band with Copenhagen live telemetry clock and high-contrast photography." },
      { label: "03 MENU GRID", url: "vortex.records.studio/#menu", src: a.menu, caption: "Fullscreen architectural route drawer separated by razor-thin structural rules." },
      { label: "04 RECORDINGS", url: "vortex.records.studio/#recordings", src: a.recordings, caption: "Interactive catalogue (VTX-001 — VTX-006) featuring live Web Audio preview deck and format filters." },
      { label: "05 ARTISTS", url: "vortex.records.studio/#artists", src: a.artists, caption: "Resident roster & touring hardware units across Copenhagen, Berlin, and Milan." },
      { label: "06 MERCHANDISE", url: "vortex.records.studio/#merchandise", src: a.merch, caption: "Small-batch physical editions on tactile bubble-wrap obsidian with live edition bag counter." }
    ];

    const monImg = $("#vwMonitorImg", root);
    const monUrl = $("#vwMonitorUrl", root);
    const monCap = $("#vwMonitorCaption", root);
    const monFig = $("#vwMonitorFigure", root);
    const tabBtns = $$(".vw-tab-btn[data-mockup-idx]", root);

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.mockupIdx) || 0;
        const sc = displayScreens[idx];
        if (!sc) return;
        tabBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        if (monImg) {
          monImg.classList.add("is-fading");
          window.setTimeout(() => {
            monImg.src = sc.src;
            monImg.classList.remove("is-fading");
          }, 120);
        }
        if (monUrl) monUrl.textContent = sc.url;
        if (monCap) monCap.textContent = sc.caption;
        if (monFig) {
          monFig.dataset.lightbox = sc.src;
          monFig.dataset.caption = `Vortex Website — ${sc.label}`;
        }
      });
    });
  }

  function workCardHTML(cs, isFeatured) {
    const aspectClass =
      isFeatured ? "aspect-featured" : cs.aspect === "portrait" ? "aspect-portrait" : cs.aspect === "tall" ? "aspect-tall" : "aspect-wide";
    let thumbInner = "";
    if (cs.heroImage) {
      thumbInner = `<img src="${cs.heroImage}" alt="${cs.shortTitle}" loading="lazy" />`;
    } else if (cs.id === "vortex" && window.VORTEX_VECTORS) {
      const V = window.VORTEX_VECTORS;
      thumbInner = `<div class="vortex-card-vector" aria-hidden="true">
        <div class="vortex-card-meta"><span>VECTOR SYSTEM</span><span>01 // X-GRID</span></div>
        <svg viewBox="${V.fullViewBox}">
          <path fill="#F3F3EF" d="${V.parts411[0]}${V.parts411[1]}${V.parts411[2]}${V.parts411[3]}${V.parts411[4]}" />
          <path fill="#F79026" d="${V.parts411[5]}${V.parts411[6]}" />
          <path fill="rgba(243,243,239,0.72)" d="${V.taglinePath}" />
        </svg>
        <div class="vortex-card-dots">
          <span style="background:#B31F59;"></span>
          <span style="background:#F79026;"></span>
          <span style="background:#F3F3EF;"></span>
        </div>
      </div>`;
    } else if (cs.id === "vortex-web" && cs.webAssets) {
      thumbInner = `<div class="vortex-web-card-stage" aria-hidden="true">
        <div class="vortex-card-meta">
          <span>FLAGSHIP SITE // SHOWREEL &amp; MOCKUPS</span>
          <span>02 // 1440PX + 390PX</span>
        </div>
        <div class="vortex-web-card-devices">
          <div class="vw-card-browser">
            <div class="vw-card-chrome"><span></span><span></span><span></span><em>VORTEX.RECORDS.STUDIO</em></div>
            <img src="${cs.webAssets.hero}" alt="" />
          </div>
          <div class="vw-card-phone">
            <img src="${cs.webAssets.mobileRecordings}" alt="" />
          </div>
        </div>
        <div class="vortex-web-card-foot">
          <span class="vw-card-pill">▶ 6-CHAPTER SHOWREEL</span>
          <span class="vw-card-pill">6 LIVE VIEWS</span>
          <span class="vw-card-pill">INTERACTIVE PROTOTYPE</span>
        </div>
      </div>`;
    } else {
      thumbInner = `<div class="beyblade-card-specimen" aria-hidden="true">
           <div class="beyblade-card-top">
             <span>A—Z // 2 CUTS</span>
             <span>@FONT-FACE</span>
           </div>
           <div class="beyblade-card-words">
             <span class="beyblade-card-word">beyblade</span>
             <span class="beyblade-card-word is-italic">display cut</span>
           </div>
         </div>`;
    }

    const totalInGroup = DATA.caseStudies.filter((c) => c.group === cs.group).length;
    const badgeText = cs.group === "works" ? `MAIN SHOWCASE // WORK ${cs.index}` : `PERSONAL / ${String(totalInGroup).padStart(2, "0")}`;
    const featureTeaser =
      isFeatured && cs.casePoints && cs.casePoints.length
        ? `<div class="work-case-teasers">
            ${cs.casePoints
              .slice(0, 3)
              .map(
                (pt) => `<div class="work-teaser-item"><span>${pt.num} ${pt.tag}</span><strong>${pt.title}</strong></div>`
              )
              .join("")}
          </div>`
        : "";

    return `
      <article class="work-card ${isFeatured ? "work-card-featured" : ""}">
        <div class="work-idx">
          <span>${cs.index}</span>
          <span class="idx-sub">↳ ${badgeText}</span>
        </div>
        <div class="work-head-line">
          <h3 class="work-title"><a href="case-study.html?project=${cs.id}">${cs.shortTitle}</a></h3>
          <span class="work-cat">${cs.categoryLabel}</span>
        </div>
        <a href="case-study.html?project=${cs.id}" class="work-thumb ${cs.heroImage ? "" : "work-thumb-code"} ${aspectClass}">
          ${thumbInner}
        </a>
        ${featureTeaser}
        <div class="work-foot">
          <a href="case-study.html?project=${cs.id}" class="work-summary">${cs.summary}</a>
          <a href="case-study.html?project=${cs.id}" class="work-arrow" aria-label="Open ${cs.shortTitle}">↗</a>
        </div>
      </article>`;
  }

  function renderSplitSectionsHTML(list) {
    const works = list.filter((c) => c.group === "works");
    const personal = list.filter((c) => c.group === "personal");
    let html = "";
    if (works.length) {
      html += `
        <div class="works-group-block">
          <div class="works-group-head">
            <span class="mono" style="color:var(--crimson);">01 // MAIN SHOWCASE — SELECTED WORKS</span>
            <span class="mono" style="color:var(--ink-muted);">BRAND GUIDELINE &amp; FLAGSHIP WEBSITE</span>
          </div>
          <div class="works-featured-wrap">${works.map((c) => workCardHTML(c, true)).join("")}</div>
        </div>`;
    }
    if (personal.length) {
      html += `
        <div class="works-group-block">
          <div class="works-group-head">
            <span class="mono" style="color:var(--crimson);">02 // PERSONAL PROJECTS</span>
            <span class="mono" style="color:var(--ink-muted);">STUDIO OIL PAINTINGS &amp; TYPE STUDY</span>
          </div>
          <div class="rasmus-row row-b">${personal.map((c) => workCardHTML(c, false)).join("")}</div>
        </div>`;
    }
    return html;
  }

  function initHomePage() {
    const rowsWrap = $("#homeWorksRows");
    if (rowsWrap) {
      rowsWrap.className = "works-split-sections";
      rowsWrap.innerHTML = renderSplitSectionsHTML(DATA.caseStudies);
    }

    const matGrid = $("#materialsGrid");
    if (matGrid) {
      matGrid.innerHTML = DATA.profile.materials
        .map(
          (m) => `
          <div class="material-tile">
            <div>
              <h3>${m.title}</h3>
              <p>${m.desc}</p>
            </div>
            <span class="material-dash" aria-hidden="true"></span>
          </div>`
        )
        .join("");
    }

    const credTable = $("#homeCredentialsTable");
    if (credTable) {
      credTable.innerHTML = DATA.profile.credentials
        .map(
          (c) => `
          <a href="${c.link}" class="dotted-row">
            <span>${c.left}</span>
            <span style="color:var(--ink-muted);">${c.mid}</span>
            <span style="color:var(--crimson);">${c.right} →</span>
          </a>`
        )
        .join("");
    }
  }

  function initCaseStudiesPage() {
    const container = $("#archiveWorksWrap");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const qGroup = params.get("group");
    let filter = qGroup === "works" || qGroup === "personal" ? qGroup : "all";

    const heroTitleEl = $("#archiveHeroTitle");
    function syncHeaderForFilter() {
      $$(".filter-btn[data-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === filter);
      });
      if (filter === "personal") {
        document.title = "Personal Projects // Ngo Dieu Anh";
        updateActiveNavLinks("personal");
        if (heroTitleEl) {
          heroTitleEl.innerHTML = `
            <span class="stagger-line-left">PERSONAL</span>
            <span class="stagger-line-mid outline">STUDIO</span>
            <span class="stagger-line-right">PROJECTS</span>`;
        }
      } else if (filter === "works") {
        document.title = "Works // Ngo Dieu Anh";
        updateActiveNavLinks("works");
        if (heroTitleEl) {
          heroTitleEl.innerHTML = `
            <span class="stagger-line-left">MAIN</span>
            <span class="stagger-line-mid outline">WORK</span>
            <span class="stagger-line-right">SHOWCASE</span>`;
        }
      } else {
        document.title = "Works & Personal // Ngo Dieu Anh";
        updateActiveNavLinks("works");
        if (heroTitleEl) {
          heroTitleEl.innerHTML = `
            <span class="stagger-line-left">WORKS</span>
            <span class="stagger-line-mid outline">&amp; PERSONAL</span>
            <span class="stagger-line-right">ARCHIVE</span>`;
        }
      }
    }

    function render() {
      syncHeaderForFilter();
      const list = filter === "all" ? DATA.caseStudies : DATA.caseStudies.filter((c) => c.group === filter);
      container.className = "works-split-sections";
      container.innerHTML = renderSplitSectionsHTML(list);

      const lbl = $("#archiveCount");
      if (lbl) lbl.textContent = `SHOWING ${String(list.length).padStart(2, "0")} / ${String(DATA.caseStudies.length).padStart(2, "0")}`;
    }

    $$(".filter-btn[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filter = btn.dataset.filter;
        const nextUrl = new URL(window.location.href);
        if (filter === "all") nextUrl.searchParams.delete("group");
        else nextUrl.searchParams.set("group", filter);
        window.history.replaceState({}, "", nextUrl.toString());
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     7. SINGLE CASE STUDY (RASMUS /project + KLAXON /showfile)
     ------------------------------------------------------------------------ */
  function initSingleCasePage() {
    const root = $("#singleCaseRoot");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    let idx = DATA.caseStudies.findIndex((c) => c.id === (params.get("project") || "vortex"));
    if (idx === -1) idx = 0;

    const cs = DATA.caseStudies[idx];
    const prevCs = DATA.caseStudies[(idx - 1 + DATA.caseStudies.length) % DATA.caseStudies.length];
    const nextCs = DATA.caseStudies[(idx + 1) % DATA.caseStudies.length];
    document.title = `${cs.shortTitle} // ${cs.group === "works" ? "Main Showcase" : "Personal Project"} — Ngo Dieu Anh`;
    updateActiveNavLinks(cs.group === "personal" ? "personal" : "works");

    const switcherHTML = DATA.caseStudies
      .map((c) => {
        const prefix = c.group === "works" ? "WORK // " : "PERSONAL // ";
        return `<a href="case-study.html?project=${c.id}" class="case-chip ${c.id === cs.id ? "active" : ""}">${prefix}${c.shortTitle}</a>`;
      })
      .join("");

    const casePointsHTML =
      cs.casePoints && cs.casePoints.length
        ? `
      <section class="case-points-section">
        <div class="wrap">
          <div class="case-points-head">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:8px;">CASE STUDY BREAKDOWN // ${cs.shortTitle}</span>
              <h2 class="display-lg">CHALLENGE, APPROACH &amp; OUTCOME</h2>
            </div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">MAIN PORTFOLIO SHOWCASE</span>
          </div>

          ${
            cs.caseMetrics && cs.caseMetrics.length
              ? `<div class="case-metrics-strip">
                  ${cs.caseMetrics
                    .map(
                      (m) => `
                    <div class="case-metric-cell">
                      <span class="case-metric-label">${m.label}</span>
                      <strong class="case-metric-val">${m.value}</strong>
                    </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          <div class="case-points-grid">
            ${cs.casePoints
              .map(
                (pt) => `
              <article class="case-point-card">
                <div class="case-point-top">
                  <span class="case-point-num">${pt.num}</span>
                  <span class="case-point-tag">${pt.tag}</span>
                </div>
                <h3 class="case-point-title">${pt.title}</h3>
                <p class="case-point-body">${pt.body}</p>
              </article>`
              )
              .join("")}
          </div>
        </div>
      </section>`
        : "";

    root.innerHTML = `
      <section class="single-top-meta">
        <div class="wrap">
          <div class="meta-cols-3">
            <div><label>[SCOPE]</label><span>${cs.scope}</span></div>
            <div><label>[CLIENT / CONTEXT]</label><span>${cs.client}</span></div>
            <div><label>[YEAR // TOOLS]</label><span>${cs.year} — ${cs.tools}</span></div>
          </div>
          <div class="case-switcher-strip">${switcherHTML}</div>
        </div>
      </section>

      <div class="giant-marquee" aria-hidden="true">
        <div class="giant-marquee-track">
          <span>${cs.title}</span><span class="dot">•</span>
          <span>${cs.categoryLabel}</span><span class="dot">•</span>
          <span>${cs.title}</span><span class="dot">•</span>
          <span>${cs.categoryLabel}</span><span class="dot">•</span>
        </div>
      </div>

      <section style="padding-top:44px;">
        <div class="wrap">
          <div class="editorial-2-3">
            <div>
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:10px;">${cs.group === "works" ? `MAIN SHOWCASE // ${cs.index}` : `PERSONAL PROJECT // ${cs.index}`}</span>
              <h1 class="display-lg scramble-target">${cs.shortTitle}</h1>
              <div style="margin-top:24px;">
                <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);display:block;margin-bottom:10px;">PALETTE</span>
                <div class="swatch-dots">
                  ${cs.palette.map((hex) => `<span class="swatch-dot" style="background:${hex}" title="${hex}"></span>`).join("")}
                </div>
              </div>
              ${
                cs.liveUrl
                  ? `<div style="margin-top:28px;">
                      <a href="${cs.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-editorial btn-crimson" data-live-site-link>VISIT LIVE WEBSITE ↗</a>
                    </div>`
                  : ""
              }
            </div>

            <div>
              <p class="editorial-lead-condensed">${cs.narrativeLead}</p>
              <p class="editorial-body">${cs.narrativeBody}</p>
              <div class="dotted-table" style="margin-top:16px;">
                ${cs.deliverables
                  .map(
                    (d, i) => `
                  <div class="dotted-row" style="grid-template-columns:46px 1fr;">
                    <span style="color:var(--crimson);">0${i + 1}</span>
                    <span>${d}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${casePointsHTML}

      <section class="section-block" style="padding-top:36px;">
        <div class="wrap">
          ${cs.id === "vortex-web" ? renderVortexWebShowcaseHTML(cs) : ""}
          ${
            cs.liveUrl
              ? `
          <div class="live-link-band">
            <div class="live-link-copy">
              <span class="mono" style="font-size:0.72rem;color:var(--crimson);display:block;margin-bottom:8px;">06 // LIVE WEBSITE — FULL PRODUCTION BUILD</span>
              <h2 class="display-lg" style="font-size:clamp(1.6rem,3.4vw,2.9rem);margin-bottom:10px;">LAUNCH ${cs.shortTitle}</h2>
              <p class="live-link-desc">Explore the complete 6-view flagship site, Web Audio vinyl preview deck, fullscreen grid menu, and merchandise editions directly in your browser.</p>
            </div>
            <div class="live-link-actions">
              <span class="mono live-link-addr">VORTEX://RECORDS-STUDIO</span>
              <a href="${cs.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-editorial btn-crimson" data-live-site-link>OPEN LIVE WEBSITE ↗</a>
            </div>
          </div>`
              : ""
          }
          ${cs.id === "vortex" ? renderVortexGuidelineHTML() : ""}
          ${cs.id === "beyblade-typeface" ? renderBeybladeSpecimenHTML() : ""}
          ${
            cs.id === "vortex"
              ? `
          <div class="vw-companion-band">
            <div>
              <span class="mono" style="font-size:0.7rem;color:var(--crimson);display:block;margin-bottom:6px;">COMPANION WORK // 02</span>
              <strong class="vw-companion-title">SEE THIS IDENTITY IN MOTION ON THE FLAGSHIP WEBSITE</strong>
            </div>
            <a href="case-study.html?project=vortex-web" class="btn-editorial btn-crimson">OPEN VORTEX WEBSITE + SHOWREEL →</a>
          </div>`
              : cs.id === "vortex-web"
                ? `
          <div class="vw-companion-band">
            <div>
              <span class="mono" style="font-size:0.7rem;color:var(--crimson);display:block;margin-bottom:6px;">COMPANION WORK // 01</span>
              <strong class="vw-companion-title">EXPLORE THE UNDERLYING LOGO GRID &amp; CHROMA BRAND MANUAL</strong>
            </div>
            <a href="case-study.html?project=vortex" class="btn-editorial">VIEW VORTEX BRAND GUIDELINE ↗</a>
          </div>`
                : ""
          }

          ${
            cs.plates.full1
              ? `
          <div class="plate-stack-full">
            <figure class="plate-full-item" data-lightbox="${cs.plates.full1}" data-caption="${cs.shortTitle} — Key Plate 01">
              <img src="${cs.plates.full1}" alt="${cs.shortTitle} Plate 01" loading="lazy" />
            </figure>
            ${
              cs.plates.full2
                ? `<figure class="plate-full-item" data-lightbox="${cs.plates.full2}" data-caption="${cs.shortTitle} — Key Plate 02">
              <img src="${cs.plates.full2}" alt="${cs.shortTitle} Plate 02" loading="lazy" />
            </figure>`
                : ""
            }
          </div>`
              : ""
          }

          ${
            cs.plates.splitLeft && cs.plates.splitRight
              ? `
          <div class="plate-split-2">
            <figure class="plate-split-item" data-lightbox="${cs.plates.splitLeft}" data-caption="${cs.shortTitle} — Detail Left">
              <img src="${cs.plates.splitLeft}" alt="Detail plate" loading="lazy" />
            </figure>
            <figure class="plate-split-item" data-lightbox="${cs.plates.splitRight}" data-caption="${cs.shortTitle} — Detail Right">
              <img src="${cs.plates.splitRight}" alt="Detail plate" loading="lazy" />
            </figure>
          </div>`
              : ""
          }

          ${
            cs.plates.mosaic && cs.plates.mosaic.length
              ? `
          <div style="margin-top:56px;">
            <span class="mono" style="font-size:0.72rem;color:var(--crimson);">CURATED ARCHIVE // CLICK ANY PLATE TO ZOOM</span>
            <div class="plate-mosaic-4">
              ${cs.plates.mosaic
                .map(
                  (m) => `
                <figure class="mosaic-tile" data-lightbox="${m.src}" data-caption="${m.caption}">
                  <img src="${m.src}" alt="${m.caption}" loading="lazy" />
                  <figcaption class="mosaic-cap">
                    <span>${m.caption}</span>
                    ${m.posterId ? `<button type="button" class="mosaic-tile-load" data-load-poster="${m.posterId}">INTERACT ↑</button>` : ""}
                  </figcaption>
                </figure>`
                )
                .join("")}
            </div>
          </div>`
              : ""
          }
        </div>
      </section>

      <nav class="case-bottom-nav" aria-label="Case study navigation">
        <div class="wrap case-bottom-nav-inner">
          <a href="case-study.html?project=${prevCs.id}" class="case-bottom-link is-prev">
            <span class="case-bottom-kicker">← PREV CASE // ${prevCs.index}</span>
            <span class="case-bottom-title">${prevCs.shortTitle}</span>
          </a>
          <a href="case-studies.html" class="case-bottom-link is-index">
            <span class="case-bottom-kicker">ARCHIVE</span>
            <span class="case-bottom-title">ALL WORKS</span>
          </a>
          <a href="case-study.html?project=${nextCs.id}" class="case-bottom-link is-next">
            <span class="case-bottom-kicker">NEXT CASE // ${nextCs.index} →</span>
            <span class="case-bottom-title">${nextCs.shortTitle}</span>
          </a>
        </div>
      </nav>
    `;

    $$("[data-lightbox]", root).forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.lightbox, el.dataset.caption));
    });

    if (cs.id === "vortex-web") {
      initVortexWebShowcase(root, cs);
    }

    const testerInput = $("#beybladeTesterInput", root);
    if (testerInput) {
      const cutBtns = $$("#beybladeCutGroup .beyblade-cut-btn", root);
      const sizeSlider = $("#beybladeSizeSlider", root);
      const trackSlider = $("#beybladeTrackSlider", root);
      const sizeVal = $("#beybladeSizeVal", root);
      const trackVal = $("#beybladeTrackVal", root);

      cutBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          cutBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          testerInput.style.fontStyle = btn.dataset.cut === "italic" ? "italic" : "normal";
        });
      });

      sizeSlider?.addEventListener("input", () => {
        testerInput.style.fontSize = `${sizeSlider.value}px`;
        if (sizeVal) sizeVal.textContent = `${sizeSlider.value}PX`;
      });

      trackSlider?.addEventListener("input", () => {
        testerInput.style.letterSpacing = `${trackSlider.value}em`;
        if (trackVal) trackVal.textContent = `${Number(trackSlider.value).toFixed(2)}EM`;
      });
    }

    $$("[data-copy-hex]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const hex = btn.dataset.copyHex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        const label = $(".vg-swatch-name", btn);
        if (label) {
          const orig = label.textContent;
          label.textContent = `COPIED ${hex}`;
          window.setTimeout(() => { label.textContent = orig; }, 1100);
        }
      });
    });

    const safeLogoPath = $("#vgSafeLogoPath", root);
    if (safeLogoPath && window.VORTEX_VECTORS) {
      $$(".vg-safe-btn[data-safe-mode]", root).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$(".vg-safe-btn[data-safe-mode]", root).forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const isWordmark = btn.dataset.safeMode === "wordmark";
          safeLogoPath.setAttribute("d", isWordmark ? window.VORTEX_VECTORS.wordmarkPath : window.VORTEX_VECTORS.fullPath);
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. SERVICES & CONTACT PAGES
     ------------------------------------------------------------------------ */
  function initServicesPage() {
    const wrap = $("#servicesDottedList");
    if (!wrap) return;
    wrap.innerHTML = DATA.services
      .map(
        (sv) => `
        <article class="service-item-row">
          <span class="display-lg" style="font-size:2rem;color:var(--crimson);">${sv.index}</span>
          <div>
            <span class="mono" style="font-size:0.68rem;color:var(--crimson);display:block;margin-bottom:6px;">${sv.tagline}</span>
            <h2 style="font-family:var(--f-head);font-size:1.35rem;text-transform:uppercase;margin-bottom:8px;">${sv.title}</h2>
            <p style="color:var(--ink-muted);font-size:0.94rem;">${sv.description}</p>
          </div>
          <ul style="list-style:none;font-family:var(--f-mono);font-size:0.74rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:8px;">
            ${sv.bullets.map((b) => `<li>— ${b}</li>`).join("")}
          </ul>
          <div style="display:flex;flex-direction:column;gap:10px;align-items:flex-start;">
            <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);">EST. ${sv.timeline}</span>
            <a href="contact.html?service=${encodeURIComponent(sv.title)}" class="btn-editorial btn-crimson">BOOK SERVICE ↗</a>
          </div>
        </article>`
      )
      .join("");
  }

  function initContactPage() {
    const form = $("#inquiryForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    const sel = $("#serviceSelect");
    if (svc && sel) {
      const opt = Array.from(sel.options).find((o) =>
        o.text.toLowerCase().includes(svc.toLowerCase().slice(0, 10))
      );
      if (opt) sel.value = opt.value;
    }

    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          const orig = btn.textContent;
          btn.textContent = "COPIED ✓";
          setTimeout(() => (btn.textContent = orig), 1400);
        } catch {
          btn.textContent = btn.dataset.copy;
        }
      });
    });

    const status = $("#formStatus");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#fName").value.trim();
      const email = $("#fEmail").value.trim();
      const service = $("#serviceSelect").value;
      const brief = $("#fBrief").value.trim();
      if (!name || !email || !brief) {
        status.className = "form-status show";
        status.textContent = "PLEASE COMPLETE NAME, EMAIL, AND BRIEF.";
        return;
      }
      const mailto = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(`[INQUIRY] ${service} — ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${brief}`)}`;
      status.className = "form-status show";
      status.innerHTML = `BRIEF LOGGED FOR <strong>${name.toUpperCase()}</strong> [${service}]. <a href="${mailto}" style="color:var(--crimson);text-decoration:underline;font-weight:700;">TRANSMIT VIA EMAIL CLIENT →</a>`;
    });
  }

  /* ------------------------------------------------------------------------
     9. KLAXON INTERACTIVE PHYSICS FOOTER CANVAS (#footerCanvas)
     ------------------------------------------------------------------------ */
  function initFooterParticles() {
    const canvas = $("#footerCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const particles = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      if (particles.length === 0) {
        const count = Math.min(72, Math.max(36, Math.floor(w / 20)));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: h - 20 - Math.random() * (h * 0.28),
            vx: (Math.random() - 0.5) * 0.6,
            vy: 0,
            r: 5 + Math.random() * 8,
            shape: i % 3,
            color: i % 4 === 0 ? "#E6E6E2" : "#D81921"
          });
        }
      }
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (110 - dist) / 110;
          p.vx += (dx / dist) * force * 2.1;
          p.vy += (dy / dist) * force * 2.4 - 0.8;
        }
        p.vy += 0.25; // gravity
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx;
        p.y += p.vy;

        if (p.y > h - p.r - 8) {
          p.y = h - p.r - 8;
          p.vy *= -0.45;
        }
        if (p.y < p.r) { p.y = p.r; p.vy *= -0.5; }
        if (p.x < p.r) { p.x = p.r; p.vx *= -0.7; }
        if (p.x > w - p.r) { p.x = w - p.r; p.vx *= -0.7; }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.shape === 0) {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        } else if (p.shape === 1) {
          ctx.rect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        } else {
          ctx.moveTo(p.x, p.y - p.r);
          ctx.lineTo(p.x + p.r, p.y + p.r);
          ctx.lineTo(p.x - p.r, p.y + p.r);
          ctx.closePath();
        }
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    tick();
  }

  /* ------------------------------------------------------------------------
     10. KLAXON CONTACT ROTATING WIREFRAME CUBE + SPHERES (#cubeCanvas)
     ------------------------------------------------------------------------ */
  function initContactCube() {
    const canvas = $("#cubeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, angle = 0;

    const verts = [
      [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
      [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1]
    ];
    const edges = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];
    const balls = Array.from({ length: 24 }, () => ({
      x: (Math.random() - 0.5) * 90,
      y: (Math.random() - 0.5) * 90,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2,
      r: 5 + Math.random() * 4
    }));

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      angle += 0.012;
      const cx = w / 2, cy = h / 2, scale = Math.min(w, h) * 0.25;
      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosB = Math.cos(angle * 0.7), sinB = Math.sin(angle * 0.7);

      const proj = verts.map(([x, y, z]) => {
        const x1 = x * cosA - z * sinA;
        const z1 = x * sinA + z * cosA;
        const y2 = y * cosB - z1 * sinB;
        const z2 = y * sinB + z1 * cosB;
        const f = 3.2 / (3.2 + z2);
        return [cx + x1 * scale * f, cy + y2 * scale * f];
      });

      ctx.strokeStyle = "#0b0b0c";
      ctx.lineWidth = 1.6;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(proj[a][0], proj[a][1]);
        ctx.lineTo(proj[b][0], proj[b][1]);
        ctx.stroke();
      });

      // Tumbling obsidian + crimson spheres inside cube bounds
      const bound = scale * 0.78;
      balls.forEach((b, idx) => {
        b.vy += 0.14;
        b.x += b.vx;
        b.y += b.vy;
        if (b.x > bound || b.x < -bound) { b.vx *= -0.9; b.x = Math.max(-bound, Math.min(bound, b.x)); }
        if (b.y > bound) { b.y = bound; b.vy *= -0.78; }
        if (b.y < -bound) { b.y = -bound; b.vy *= -0.78; }
        ctx.fillStyle = idx % 5 === 0 ? "#D81921" : "#0b0b0c";
        ctx.beginPath();
        ctx.arc(cx + b.x, cy + b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    tick();
  }

  /* ------------------------------------------------------------------------
     10B. SCROLL REVEALS & SCROLL-SCRUBBED PARALLAX ANIMATIONS
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    // Tag key editorial elements for staggered clip/rise scroll entrance
    const revealSelectors = [
      ".work-card",
      ".material-tile",
      ".dotted-row",
      ".about-cols-3 p",
      ".plate-full-item",
      ".plate-split-item",
      ".mosaic-tile",
      ".service-item-row",
      ".live-window-wrap",
      ".float-card"
    ];

    const items = $$(revealSelectors.join(", "));
    items.forEach((el, idx) => {
      const isMedia = el.matches(".work-card, .plate-full-item, .plate-split-item, .mosaic-tile, .live-window-wrap");
      el.classList.add(isMedia ? "sr-clip" : "sr-reveal");
      el.style.transitionDelay = `${(idx % 4) * 65}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    items.forEach((el) => io.observe(el));

    // Scroll-scrubbed horizontal drift on hero lines + subtle image parallax
    const scrubEls = $$("[data-scrub]");
    const parallaxThumbs = $$(".work-thumb img");
    let ticking = false;

    function onScrollFrame() {
      const sy = window.scrollY;
      const vh = window.innerHeight || 900;

      // Guarantee reveal for any item already within or above the viewport
      items.forEach((el) => {
        if (!el.classList.contains("is-inview")) {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 60) {
            el.classList.add("is-inview");
            io.unobserve(el);
          }
        }
      });

      scrubEls.forEach((el) => {
        const factor = parseFloat(el.dataset.scrub || "0");
        const progress = Math.min(1.2, sy / vh);
        el.style.transform = `translate3d(${(progress * factor * 90).toFixed(1)}px, ${(progress * -18).toFixed(1)}px, 0)`;
      });

      parallaxThumbs.forEach((img, idx) => {
        const rect = img.parentElement.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const norm = (rect.top + rect.height / 2 - vh / 2) / vh;
          const speed = (idx % 2 === 0 ? 1 : -0.75) * 14;
          img.style.transform = `scale(1.07) translateY(${(norm * speed).toFixed(1)}px)`;
        }
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(onScrollFrame);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScrollFrame();
  }

  /* ------------------------------------------------------------------------
     11. BOOTSTRAP
     ------------------------------------------------------------------------ */
  playIncomingNavSlide();

  document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initNavigation();
    initHeroTilt();
    initHomePage();
    initCaseStudiesPage();
    initSingleCasePage();
    initServicesPage();
    initContactPage();
    initScrambleHeadings();
    initScrollAnimations();
    initFooterParticles();
    initContactCube();
  });
})();
