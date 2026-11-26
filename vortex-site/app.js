(() => {
  const ROUTES = {
    home: { view: "home", title: "VORTEX — Records Studio" },
    "about-1": { view: "about", slide: 1, title: "VORTEX — About Us" },
    "about-2": { view: "about", slide: 2, title: "VORTEX — About Us" },
    "about-3": { view: "about", slide: 3, title: "VORTEX — About Us" },
    recordings: { view: "recordings", title: "VORTEX — Recordings" },
    artists: { view: "artists", title: "VORTEX — Artists" },
    merchandise: { view: "merchandise", title: "VORTEX — Merchandise" },
    newsletter: { view: "newsletter", title: "VORTEX — Newsletter" },
  };

  const RELEASES = {
    "VTX-001": {
      id: "VTX-001",
      format: "vinyl",
      badge: 'VTX-001 // 12" 180G VINYL',
      artist: "KAELEN NOIR",
      title: "STATIC CHAMBERS LP",
      specs: "2024 • 134 BPM • COPENHAGEN",
      bpm: 134,
      baseHz: 52,
      cover: "./assets/media/rec-vinyl.jpg",
      coverAlt: "VTX-001 Static Chambers LP vinyl sleeve",
      notes:
        "Recorded live through an overdriven Studer 169 desk into 1/4-inch tape. Deep sub-harmonic kicks meet metallic tape saturation and nocturnal industrial arpeggios.",
      tracks: [
        { code: "A1", name: "IRON CONDUIT", duration: "05:42" },
        { code: "A2", name: "CONCRETE RESONANCE", duration: "06:18" },
        { code: "B1", name: "SUB-BASEMENT 04", duration: "05:09" },
        { code: "B2", name: "NO SIGNAL REMAINING", duration: "07:03" },
      ],
    },
    "VTX-002": {
      id: "VTX-002",
      format: "dubplate",
      badge: "VTX-002 // 10\" ACETATE DUBPLATE",
      artist: "MARA SOLIS",
      title: "SUBTERRANEAN DUBPLATE 04",
      specs: "2024 • 140 BPM • DIRECT CUT",
      bpm: 140,
      baseHz: 58,
      cover: "./assets/gallery/photo-dj-decks.jpg",
      coverAlt: "VTX-002 Subterranean Dubplate 04 analog turntable cut",
      notes:
        "Cut directly to lacquer at Refshaleøen without digital limiting. Broken acid basslines, Dub Siren feedback tails, and heavy groove for big-room horns.",
      tracks: [
        { code: "A1", name: "LATHE PRESSURE", duration: "05:14" },
        { code: "A2", name: "ACID CORRIDOR", duration: "05:51" },
        { code: "B1", name: "DUB SIREN TEST 04", duration: "06:28" },
      ],
    },
    "VTX-003": {
      id: "VTX-003",
      format: "live",
      badge: "VTX-003 // LIVE BUNKER RECORDING",
      artist: "VORTEX SOUND SYSTEM",
      title: "LIVE AT KØDBYEN BUNKER",
      specs: "2024 • 138 BPM • TWO-TRACK MASTER",
      bpm: 138,
      baseHz: 49,
      cover: "./assets/gallery/photo-club-crowd.jpg",
      coverAlt: "VTX-003 Live at Kødbyen Bunker underground DJ set",
      notes:
        "Uncut 04:00 AM warehouse recording captured with omni room mics tucked beside the stacks. Relentless kinetic percussion and crowd static left untouched.",
      tracks: [
        { code: "01", name: "BUNKER ENTRY PART I", duration: "08:12" },
        { code: "02", name: "HORN STACK DRIVE", duration: "07:45" },
        { code: "03", name: "04:00AM CLOSING SIGNAL", duration: "09:10" },
      ],
    },
    "VTX-004": {
      id: "VTX-004",
      format: "live",
      badge: 'VTX-004 // 2" ANALOG REEL SESSION',
      artist: "SØREN FROST",
      title: "FEEDBACK & IRON TAPE",
      specs: "2023 • 122 BPM • STUDIO LIVE",
      bpm: 122,
      baseHz: 65,
      cover: "./assets/media/rec-mic.jpg",
      coverAlt: "VTX-004 Feedback & Iron Tape live microphone recording session",
      notes:
        "Baritone guitar feedback, acoustic drums driven through spring tanks, and coldwave synth arpeggios tracked completely live in Room A.",
      tracks: [
        { code: "A1", name: "RUSTED WIRE", duration: "04:38" },
        { code: "A2", name: "ASHES ON THE VU METER", duration: "05:26" },
        { code: "B1", name: "WINTER SIGNAL (REEL MIX)", duration: "06:41" },
      ],
    },
    "VTX-005": {
      id: "VTX-005",
      format: "vinyl",
      badge: 'VTX-005 // GATEFOLD 12" LP',
      artist: "VORTEX COLLECTIVE",
      title: "PROJECT VOR-TEX-X LP",
      specs: "2024 • 132 BPM • 180G PRESSING",
      bpm: 132,
      baseHz: 50,
      cover: "./assets/gallery/artboard-78.jpg",
      coverAlt: "VTX-005 Project VOR-TEX-X Gatefold 12-inch vinyl mockup",
      notes:
        "Flagship label compilation uniting five Copenhagen hardware producers across a dual-pocket heavy sleeve with hand-stamped center labels.",
      tracks: [
        { code: "A1", name: "GATEFOLD SIGNAL", duration: "06:04" },
        { code: "A2", name: "REFSHALEØEN CONCRETE", duration: "05:37" },
        { code: "B1", name: "IRON REVERB TEST", duration: "06:49" },
      ],
    },
    "VTX-006": {
      id: "VTX-006",
      format: "dubplate",
      badge: "VTX-006 // CRIMSON ARCHIVE CUT",
      artist: "LUKAS VEGA",
      title: "VORTEX NO.9 SESSION CUT",
      specs: "2024 • 128 BPM • SPECIAL EDITION",
      bpm: 128,
      baseHz: 55,
      cover: "./assets/gallery/artboard-79.jpg",
      coverAlt: "VTX-006 Vortex No.9 crimson archival sleeve and disc",
      notes:
        "Sub-heavy bassline sketches tracked straight through a vintage Marshall tube stack and resonant filterbank into Room B.",
      tracks: [
        { code: "01", name: "NO.9 SUB PRESSURE", duration: "05:22" },
        { code: "02", name: "TUBE OVERDRIVE DUB", duration: "06:15" },
      ],
    },
  };

  const ARTISTS = {
    frost: {
      code: "ROSTER FILE // VTX-A01",
      name: "SØREN FROST",
      bio: "Trained in industrial acoustics across basements from Aarhus to Berlin, Søren routes baritone guitar feedback through dual spring tanks, bucket-brigade delays, and modular clock dividers to sculpt tectonic post-punk.",
      gear: "Fender Bass VI • Studer 169 • Roland RE-201 Space Echo • Eurorack Clock",
      date: "NOV 22 — KØDBYEN BUNKER, COPENHAGEN",
      releaseId: "VTX-004",
    },
    vance: {
      code: "ROSTER FILE // VTX-A02",
      name: "MIRA VANCE",
      bio: "Unfiltered vocal textures captured on Coles 4038 ribbon mics inside untreated concrete chambers. Mira fuses spoken-word distortion with sharp electro percussion and dark coldwave harmonies.",
      gear: "Coles 4038 Ribbon • Vermona PERfourMER • Elektron Machinedrum SPS-1",
      date: "DEC 06 — TRESOR GLOBUS, BERLIN",
      releaseId: "VTX-002",
    },
    kinetik: {
      code: "ROSTER FILE // VTX-A03",
      name: "KINETIK RIOT",
      bio: "Three-piece hardware unit turning warehouse sound systems into kinetic pressure chambers. Every performance is mixed live on rotary consoles with zero backing laptops or pre-rendered stems.",
      gear: "Erica Synths Techno System • TR-909 • Quadraphonic Dub Matrix",
      date: "DEC 14 — MACAO ARCHIVE HALL, MILAN",
      releaseId: "VTX-003",
    },
    krol: {
      code: "ROSTER FILE // VTX-A04",
      name: "TOMASZ KROL",
      bio: "High-impact live percussion driving Vortex's hybrid studio sessions—poly-rhythmic acoustic drum shells stacked with triggered metallic transients and distorted sub-harmonic bass pulses.",
      gear: "1974 Ludwig Vistalite Kit • Nord Drum 3P • Sherman Filterbank II",
      date: "JAN 11 — JASNA 1 ROOM 2, WARSAW",
      releaseId: "VTX-001",
    },
    vega: {
      code: "ROSTER FILE // VTX-A05",
      name: "LUKAS VEGA",
      bio: "Resident low-frequency specialist pairing twin 4x12 Marshall stacks with custom dub preamps and analog spring reverb chains for physical sub-bass room resonance.",
      gear: "Ampeg SVT Classic • Dual 4x12 Cabs • Mutator Filter",
      date: "JAN 25 — VEGA BASEMENT, COPENHAGEN",
      releaseId: "VTX-006",
    },
    static: {
      code: "ROSTER FILE // VTX-A06",
      name: "STATIC YOUTH",
      bio: "Three-piece noise punk outfit recording fast, unfiltered one-take studio sessions under strobe lights with room compression hammered past threshold.",
      gear: "Fender Twin • Analog Reel Echo • Live Ribbon Overheads",
      date: "FEB 08 — LOPPEN CHRISTIANIA, COPENHAGEN",
      releaseId: "VTX-005",
    },
  };

  const MERCH_ITEMS = {
    "ED-01": { id: "ED-01", title: "MOVEMENT SILKSCREEN POSTER", price: 35, hasSize: false },
    "ED-02": { id: "ED-02", title: 'NOISE ISSUE 04 & 7" FLEXI', price: 24, hasSize: false },
    "ED-03": { id: "ED-03", title: "TRANSMISSION SWIRL HOODIE", price: 85, hasSize: true },
    "ED-04": { id: "ED-04", title: "VTX-001 WHITE LABEL BUNDLE", price: 48, hasSize: false },
    "ED-05": { id: "ED-05", title: "CRIMSON BUNKER PHOTO TEE", price: 42, hasSize: true },
    "ED-06": { id: "ED-06", title: 'MOVEMENT 12" RECORD TOTE', price: 28, hasSize: false },
    "ED-07": { id: "ED-07", title: "WHEATPASTE POSTER TRIPTYCH", price: 38, hasSize: false },
    "ED-08": { id: "ED-08", title: "STUDIO STATIONERY & PROMO KIT", price: 30, hasSize: false },
  };

  const appEl = document.getElementById("app");
  const views = {
    home: document.getElementById("view-home"),
    about: document.getElementById("view-about"),
    recordings: document.getElementById("view-recordings"),
    artists: document.getElementById("view-artists"),
    merchandise: document.getElementById("view-merchandise"),
    newsletter: document.getElementById("view-newsletter"),
  };

  const aboutSlides = Array.from(document.querySelectorAll(".about-slide"));
  const navOverlay = document.getElementById("nav-menu-overlay");
  const introCurtain = document.getElementById("intro-curtain");
  const menuOpenButtons = Array.from(document.querySelectorAll("[data-menu-open]"));
  const menuCloseButton = document.querySelector("[data-menu-close]");
  const spotlight = document.getElementById("cursor-spotlight");

  let activeRoute = "home";
  let lastTriggerBtn = null;

  // =========================================================================
  // Intro Curtain Reveal (adlens.pro film wipe)
  // =========================================================================
  function revealSite() {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        appEl.classList.remove("is-booting");
        appEl.classList.add("is-ready");
      });
    });

    if (introCurtain) {
      introCurtain.addEventListener(
        "transitionend",
        () => introCurtain.classList.add("is-done"),
        { once: true }
      );
      window.setTimeout(() => introCurtain.classList.add("is-done"), 1100);
    }
  }

  // =========================================================================
  // Studio Monitor Web Audio Synthesizer (Click-triggered preview)
  // =========================================================================
  let audioCtx = null;
  let synthTimer = null;
  let timeTimer = null;
  let isPlaying = false;
  let activeReleaseId = "VTX-001";
  let activeTrackIdx = 0;
  let elapsedSec = 0;

  const studioPlayerEl = document.getElementById("studio-player");
  const playerToggleBtn = document.getElementById("player-toggle-btn");
  const playerBtnLabel = document.getElementById("player-btn-label");
  const playerTimeEl = document.getElementById("player-time");

  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopAudioMonitor() {
    isPlaying = false;
    window.clearInterval(synthTimer);
    window.clearInterval(timeTimer);
    synthTimer = null;
    timeTimer = null;

    if (studioPlayerEl && playerToggleBtn && playerBtnLabel) {
      studioPlayerEl.classList.remove("is-playing");
      playerToggleBtn.classList.remove("is-playing");
      playerToggleBtn.setAttribute("aria-pressed", "false");
      playerBtnLabel.textContent = "preview master";
    }
  }

  function triggerPulseStep(baseHz) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseHz * 2.2, now);
    osc.frequency.exponentialRampToValueAtTime(baseHz, now + 0.08);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  function startAudioMonitor() {
    const release = RELEASES[activeReleaseId];
    if (!release) return;
    stopAudioMonitor();
    isPlaying = true;

    try {
      const AudioClass = window.AudioContext || window.webkitAudioContext;
      if (AudioClass) {
        if (!audioCtx) audioCtx = new AudioClass();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const stepMs = Math.round((60 / release.bpm) * 1000);
        triggerPulseStep(release.baseHz);
        synthTimer = window.setInterval(() => triggerPulseStep(release.baseHz), stepMs);
      }
    } catch {
      // Visual monitor continues cleanly even if browser blocks audio
    }

    const totalLabel = release.tracks[activeTrackIdx]?.duration || "05:42";
    timeTimer = window.setInterval(() => {
      elapsedSec += 1;
      if (playerTimeEl) {
        playerTimeEl.textContent = `${formatSec(elapsedSec)} / ${totalLabel}`;
      }
    }, 1000);

    if (studioPlayerEl && playerToggleBtn && playerBtnLabel) {
      studioPlayerEl.classList.add("is-playing");
      playerToggleBtn.classList.add("is-playing");
      playerToggleBtn.setAttribute("aria-pressed", "true");
      playerBtnLabel.textContent = "stop monitor";
    }
  }

  playerToggleBtn?.addEventListener("click", () => {
    if (isPlaying) {
      stopAudioMonitor();
    } else {
      startAudioMonitor();
    }
  });

  // =========================================================================
  // Recordings View Rendering
  // =========================================================================
  const recCoverEl = document.getElementById("rec-cover");
  const recBadgeEl = document.getElementById("rec-badge");
  const recArtistEl = document.getElementById("rec-artist");
  const recSpecsEl = document.getElementById("rec-specs");
  const recTitleEl = document.getElementById("rec-title");
  const recNotesEl = document.getElementById("rec-notes");
  const recTracklistEl = document.getElementById("rec-tracklist");
  const recRows = Array.from(document.querySelectorAll(".rec-row"));
  const recFilterBtns = Array.from(document.querySelectorAll("[data-rec-filter]"));

  function renderRelease(releaseId, keepAudio = false) {
    const release = RELEASES[releaseId];
    if (!release) return;
    activeReleaseId = releaseId;
    activeTrackIdx = 0;
    elapsedSec = 0;

    if (!keepAudio && isPlaying) {
      stopAudioMonitor();
    }

    if (recCoverEl) {
      recCoverEl.src = release.cover;
      recCoverEl.alt = release.coverAlt;
    }
    if (recBadgeEl) recBadgeEl.textContent = release.badge;
    if (recArtistEl) recArtistEl.textContent = release.artist;
    if (recSpecsEl) recSpecsEl.textContent = release.specs;
    if (recTitleEl) recTitleEl.textContent = release.title;
    if (recNotesEl) recNotesEl.textContent = release.notes;

    if (recTracklistEl) {
      recTracklistEl.innerHTML = release.tracks
        .map(
          (track, idx) => `
          <li>
            <button type="button" class="rec-track-btn${idx === 0 ? " is-active" : ""}" data-track-idx="${idx}">
              <span><strong>${track.code}</strong> &mdash; ${track.name}</span>
              <span>${track.duration}</span>
            </button>
          </li>`
        )
        .join("");
    }

    if (playerTimeEl) {
      playerTimeEl.textContent = `00:00 / ${release.tracks[0].duration}`;
    }

    recRows.forEach((row) => {
      row.classList.toggle("is-selected", row.dataset.releaseId === releaseId);
    });
  }

  recRows.forEach((row) => {
    row.addEventListener("click", () => renderRelease(row.dataset.releaseId));
  });

  recTracklistEl?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-track-idx]");
    if (!btn) return;
    activeTrackIdx = Number(btn.dataset.trackIdx);
    elapsedSec = 0;
    const release = RELEASES[activeReleaseId];
    const dur = release?.tracks[activeTrackIdx]?.duration || "05:00";
    if (playerTimeEl) playerTimeEl.textContent = `00:00 / ${dur}`;

    Array.from(recTracklistEl.querySelectorAll(".rec-track-btn")).forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeTrackIdx);
    });
  });

  recFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const fmt = btn.dataset.recFilter;
      recFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      let firstVisible = null;
      recRows.forEach((row) => {
        const show = fmt === "all" || row.dataset.format === fmt;
        row.hidden = !show;
        if (show && !firstVisible) firstVisible = row.dataset.releaseId;
      });

      const currentRow = recRows.find((r) => r.dataset.releaseId === activeReleaseId);
      if (currentRow?.hidden && firstVisible) {
        renderRelease(firstVisible);
      }
    });
  });

  // =========================================================================
  // Artists View Interactions
  // =========================================================================
  const artistCards = Array.from(document.querySelectorAll(".artist-card"));
  const dossierCodeEl = document.getElementById("dossier-code");
  const dossierNameEl = document.getElementById("dossier-name");
  const dossierBioEl = document.getElementById("dossier-bio");
  const dossierGearEl = document.getElementById("dossier-gear");
  const dossierDateEl = document.getElementById("dossier-date");
  const dossierReleaseLinkEl = document.getElementById("dossier-release-link");

  function renderArtist(artistKey) {
    const artist = ARTISTS[artistKey];
    if (!artist) return;
    if (dossierCodeEl) dossierCodeEl.textContent = artist.code;
    if (dossierNameEl) dossierNameEl.textContent = artist.name;
    if (dossierBioEl) dossierBioEl.textContent = artist.bio;
    if (dossierGearEl) dossierGearEl.textContent = artist.gear;
    if (dossierDateEl) dossierDateEl.textContent = artist.date;
    if (dossierReleaseLinkEl) dossierReleaseLinkEl.dataset.targetRelease = artist.releaseId;

    artistCards.forEach((card) => {
      card.classList.toggle("is-selected", card.dataset.artistId === artistKey);
    });
  }

  artistCards.forEach((card) => {
    card.addEventListener("click", () => renderArtist(card.dataset.artistId));
  });

  dossierReleaseLinkEl?.addEventListener("click", () => {
    const rel = dossierReleaseLinkEl.dataset.targetRelease;
    if (rel && RELEASES[rel]) {
      renderRelease(rel);
    }
  });

  // =========================================================================
  // Merchandise Bag & Reservation Drawer
  // =========================================================================
  const bag = [];
  let selectedHoodieSize = "M";
  const bagCountEl = document.getElementById("bag-count");
  const bagToggleBtn = document.getElementById("bag-toggle-btn");
  const bagDrawerEl = document.getElementById("bag-drawer");
  const bagItemsEl = document.getElementById("bag-items");
  const bagClearBtn = document.getElementById("bag-clear-btn");
  const bagOrderForm = document.getElementById("bag-order-form");
  const bagEmailInput = document.getElementById("bag-email");
  const bagStatusEl = document.getElementById("bag-status");

  function renderBag() {
    const totalCount = bag.length;
    const totalEur = bag.reduce((sum, item) => sum + item.price, 0);
    if (bagCountEl) {
      bagCountEl.textContent = `${String(totalCount).padStart(2, "0")} ITEMS • €${totalEur}`;
    }

    if (!bagItemsEl) return;
    if (totalCount === 0) {
      bagItemsEl.innerHTML =
        '<p class="merch-desc">YOUR EDITION BAG IS EMPTY. SELECT ITEMS ABOVE TO RESERVE.</p>';
      return;
    }

    bagItemsEl.innerHTML = bag
      .map(
        (item, idx) => `
        <div class="bag-item-row">
          <span>${item.id} — ${item.title}${item.size ? ` (${item.size})` : ""}</span>
          <div>
            <span>€${item.price}</span>
            <button type="button" class="bag-remove-btn" data-remove-idx="${idx}">[remove]</button>
          </div>
        </div>`
      )
      .join("");
  }

  document.querySelectorAll(".size-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedHoodieSize = pill.dataset.size || "M";
      pill
        .closest(".size-group")
        ?.querySelectorAll(".size-pill")
        .forEach((p) => p.classList.toggle("is-active", p === pill));
    });
  });

  document.querySelectorAll("[data-add-merch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.addMerch;
      const spec = MERCH_ITEMS[id];
      if (!spec) return;
      const cardSize = btn
        .closest(".merch-card")
        ?.querySelector(".size-pill.is-active")?.dataset.size;
      bag.push({
        id: spec.id,
        title: spec.title,
        price: spec.price,
        size: spec.hasSize ? cardSize || selectedHoodieSize : null,
      });
      if (bagDrawerEl) bagDrawerEl.hidden = false;
      if (bagStatusEl) bagStatusEl.textContent = "";
      renderBag();
      const orig = btn.textContent;
      btn.textContent = "added ✓";
      window.setTimeout(() => {
        btn.textContent = orig;
      }, 900);
    });
  });

  // =========================================================================
  // Brand Guideline Plates Lightbox Modal
  // =========================================================================
  const lightboxEl = document.getElementById("plate-lightbox");
  const lightboxImgEl = document.getElementById("lightbox-img");
  const lightboxTitleEl = document.getElementById("lightbox-title");
  const lightboxCloseBtn = document.getElementById("lightbox-close");

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-plate-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightboxEl || !lightboxImgEl || !lightboxTitleEl) return;
      lightboxImgEl.src = btn.dataset.plateSrc;
      lightboxImgEl.alt = btn.dataset.plateTitle || "Vortex Brand Plate";
      lightboxTitleEl.textContent = btn.dataset.plateTitle || "BRAND PLATE";
      lightboxEl.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxCloseBtn?.focus();
    });
  });

  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxEl?.addEventListener("click", (event) => {
    if (event.target === lightboxEl) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightboxEl && !lightboxEl.hidden) {
      closeLightbox();
    }
  });

  bagToggleBtn?.addEventListener("click", () => {
    if (bagDrawerEl) bagDrawerEl.hidden = !bagDrawerEl.hidden;
  });

  bagClearBtn?.addEventListener("click", () => {
    bag.length = 0;
    if (bagStatusEl) bagStatusEl.textContent = "";
    renderBag();
  });

  bagItemsEl?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-idx]");
    if (!removeBtn) return;
    const idx = Number(removeBtn.dataset.removeIdx);
    bag.splice(idx, 1);
    renderBag();
  });

  bagOrderForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (bag.length === 0) {
      if (bagStatusEl) bagStatusEl.textContent = "ADD AT LEAST ONE EDITION ITEM BEFORE RESERVING.";
      return;
    }
    const email = bagEmailInput?.value.trim();
    if (!email) return;
    const ref = `VTX-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = bag.reduce((s, x) => s + x.price, 0);
    if (bagStatusEl) {
      bagStatusEl.textContent = `RESERVATION ${ref} (€${total}) LOGGED — STUDIO INVOICE QUEUED FOR ${email.toUpperCase()}.`;
    }
    bag.length = 0;
    bagOrderForm.reset();
    renderBag();
  });

  // =========================================================================
  // Newsletter Dispatch Subscription
  // =========================================================================
  const newsletterForm = document.getElementById("newsletter-form");
  const nlEmailInput = document.getElementById("nl-email");
  const nlCityInput = document.getElementById("nl-city");
  const nlStatusEl = document.getElementById("nl-status");

  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = nlEmailInput?.value.trim();
    if (!email) return;
    const city = nlCityInput?.value.trim() || "GLOBAL UNDERGROUND";
    const channels = Array.from(
      newsletterForm.querySelectorAll('input[type="checkbox"]:checked')
    ).map((cb) => cb.value.toUpperCase());

    const chText = channels.length > 0 ? channels.join(" / ") : "GENERAL DISPATCHES";
    if (nlStatusEl) {
      nlStatusEl.textContent = `SIGNAL LOCKED FOR ${email.toUpperCase()} (${city.toUpperCase()}) — CHANNELS: ${chText}.`;
    }
    newsletterForm.reset();
  });

  // =========================================================================
  // Smooth Damped Wheel Scroll, Sticky Menu Pill & Adaptive Cursor Sizing
  // =========================================================================
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isCoarsePointer = window.matchMedia("(hover: none), (pointer: coarse)");
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const lightboxModal = document.getElementById("plate-lightbox");
  const homeHeroEl = document.querySelector(".home-hero");

  let smoothTargetY = window.scrollY || 0;
  let smoothCurrentY = smoothTargetY;
  let smoothRafId = null;
  let subnavScrollTimer = null;

  function updateSpotlightMode() {
    if (!spotlight) return;
    const inHeroTop =
      activeRoute === "home" &&
      navOverlay.hidden &&
      window.scrollY < Math.max(220, (window.innerHeight || 900) * 0.65);
    spotlight.classList.toggle("is-compact", !inHeroTop);
  }

  function syncScrollState() {
    const vh = window.innerHeight || 900;
    const scrollY = window.scrollY || 0;
    const isSubpage = activeRoute !== "home";
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

    appEl.classList.toggle("has-scrolled-hero", scrollY > vh * 0.65);
    appEl.classList.toggle("has-subnav-scrolled", isSubpage && scrollY > 40);
    appEl.classList.toggle("has-subnav-at-bottom", isSubpage && scrollY >= maxScroll - 64);

    if (isSubpage && scrollY > 40) {
      appEl.classList.add("has-subnav-scrolling");
      window.clearTimeout(subnavScrollTimer);
      subnavScrollTimer = window.setTimeout(() => {
        appEl.classList.remove("has-subnav-scrolling");
      }, 1250);
    } else {
      window.clearTimeout(subnavScrollTimer);
      appEl.classList.remove("has-subnav-scrolling");
    }

    if (homeHeroEl) {
      const fadeRatio = Math.min(Math.max(scrollY / (vh * 0.62), 0), 1);
      homeHeroEl.style.setProperty("--hero-fade", fadeRatio.toFixed(3));
    }
    updateSpotlightMode();
    if (smoothRafId === null) {
      smoothTargetY = scrollY;
      smoothCurrentY = smoothTargetY;
    }
  }

  function tickSmoothScroll() {
    if (!navOverlay.hidden || prefersReducedMotion.matches) {
      smoothRafId = null;
      return;
    }
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - (window.innerHeight || 900)
    );
    smoothTargetY = Math.min(Math.max(smoothTargetY, 0), maxScroll);
    smoothCurrentY += (smoothTargetY - smoothCurrentY) * 0.072;

    if (Math.abs(smoothTargetY - smoothCurrentY) < 0.35) {
      smoothCurrentY = smoothTargetY;
      window.scrollTo(0, smoothCurrentY);
      smoothRafId = null;
      return;
    }

    window.scrollTo(0, smoothCurrentY);
    smoothRafId = window.requestAnimationFrame(tickSmoothScroll);
  }

  function hasScrollableParent(el) {
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      const style = window.getComputedStyle(node);
      if (
        (style.overflowY === "auto" || style.overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight + 2
      ) {
        return true;
      }
      node = node.parentElement;
    }
    return false;
  }

  if (!isCoarsePointer.matches) {
    window.addEventListener(
      "wheel",
      (event) => {
        if (
          prefersReducedMotion.matches ||
          !navOverlay.hidden ||
          (lightboxModal && !lightboxModal.hidden) ||
          event.ctrlKey ||
          event.metaKey ||
          Math.abs(event.deltaY) <= Math.abs(event.deltaX)
        ) {
          return;
        }
        const target = event.target instanceof Element ? event.target : null;
        if (target && hasScrollableParent(target)) return;

        event.preventDefault();
        let deltaPx = event.deltaY;
        if (event.deltaMode === 1) deltaPx *= 28;
        else if (event.deltaMode === 2) deltaPx *= window.innerHeight || 900;

        // Deliberately slowed heavy analog momentum scroll
        smoothTargetY += deltaPx * 0.58;
        if (smoothRafId === null) {
          smoothCurrentY = window.scrollY;
          smoothRafId = window.requestAnimationFrame(tickSmoothScroll);
        }
      },
      { passive: false }
    );
  }

  window.addEventListener("scroll", syncScrollState, { passive: true });
  syncScrollState();

  scrollTopBtn?.addEventListener("click", () => {
    if (prefersReducedMotion.matches || isCoarsePointer.matches) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    smoothCurrentY = window.scrollY;
    smoothTargetY = 0;
    if (smoothRafId === null) {
      smoothRafId = window.requestAnimationFrame(tickSmoothScroll);
    }
  });

  // =========================================================================
  // Routing & View Switching
  // =========================================================================
  function setActiveRoute(routeKey, updateHash = true) {
    const key = ROUTES[routeKey] ? routeKey : "home";
    const config = ROUTES[key];
    activeRoute = key;
    appEl.dataset.view = config.view;
    document.title = config.title;

    if (config.view !== "recordings" && isPlaying) {
      stopAudioMonitor();
    }

    Object.entries(views).forEach(([viewName, el]) => {
      if (!el) return;
      const isMatch = viewName === config.view;
      el.hidden = !isMatch;
      el.classList.toggle("is-active", isMatch);
    });

    if (config.view === "about") {
      aboutSlides.forEach((slideEl) => {
        const slideNum = Number(slideEl.dataset.slide);
        const isCurrent = slideNum === config.slide;
        slideEl.hidden = !isCurrent;
        slideEl.classList.toggle("is-active", isCurrent);
      });
    }

    if (updateHash) {
      const targetHash = `#${key}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, "", targetHash);
      }
    }

    if (smoothRafId !== null) {
      window.cancelAnimationFrame(smoothRafId);
      smoothRafId = null;
    }
    smoothTargetY = 0;
    smoothCurrentY = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
    syncScrollState();

    if (config.view === "home") {
      window.requestAnimationFrame(() => buildSplitLines());
    }
  }

  function syncFromHash() {
    const raw = window.location.hash.replace(/^#/, "").trim();
    setActiveRoute(ROUTES[raw] ? raw : "home", false);
  }

  document.addEventListener("click", (event) => {
    const navTrigger = event.target.closest("[data-nav]");
    if (navTrigger) {
      event.preventDefault();
      const targetRoute = navTrigger.dataset.nav;
      closeMenu();
      setActiveRoute(targetRoute, true);
      return;
    }

    const slideTrigger = event.target.closest("[data-slide-to]");
    if (slideTrigger) {
      const slideNum = Number(slideTrigger.dataset.slideTo);
      if (slideNum >= 1 && slideNum <= 3) {
        setActiveRoute(`about-${slideNum}`, true);
      }
    }
  });

  window.addEventListener("hashchange", syncFromHash);

  // =========================================================================
  // Full-Screen Navigation Menu
  // =========================================================================
  function openMenu(triggerEl, isKeyboard = false) {
    lastTriggerBtn = triggerEl || null;
    navOverlay.hidden = false;
    menuOpenButtons.forEach((btn) => btn.setAttribute("aria-expanded", "true"));
    spotlight.classList.remove("is-visible");
    document.body.style.overflow = "hidden";
    if (isKeyboard) {
      menuCloseButton?.focus();
    }
  }

  function closeMenu(restoreFocus = false) {
    if (navOverlay.hidden) return;
    navOverlay.hidden = true;
    menuOpenButtons.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
    document.body.style.overflow = "";
    if (restoreFocus && lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
    lastTriggerBtn = null;
  }

  menuOpenButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => openMenu(btn, event.detail === 0));
  });

  menuCloseButton?.addEventListener("click", (event) => closeMenu(event.detail === 0));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !navOverlay.hidden) {
      closeMenu(true);
      return;
    }

    if (navOverlay.hidden && activeRoute.startsWith("about-")) {
      const currentSlide = ROUTES[activeRoute].slide;
      if (event.key === "ArrowRight" && currentSlide < 3) {
        setActiveRoute(`about-${currentSlide + 1}`, true);
      } else if (event.key === "ArrowLeft" && currentSlide > 1) {
        setActiveRoute(`about-${currentSlide - 1}`, true);
      }
    }
  });

  // =========================================================================
  // Interactive Difference Cursor Spotlight
  // =========================================================================
  let targetX = -9999;
  let targetY = -9999;
  let currentX = -9999;
  let currentY = -9999;
  let rafId = null;
  let hasEntered = false;

  function renderSpotlight() {
    const ease = prefersReducedMotion.matches ? 1 : 0.16;
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;

    spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

    if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
      rafId = window.requestAnimationFrame(renderSpotlight);
    } else {
      currentX = targetX;
      currentY = targetY;
      spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = null;
    }
  }

  if (!isCoarsePointer.matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch" || !navOverlay.hidden) return;
        targetX = event.clientX;
        targetY = event.clientY;

        const targetEl = event.target instanceof Element ? event.target : null;
        const onTextInput = Boolean(targetEl?.closest("input, textarea"));
        const onInteractive = Boolean(
          targetEl?.closest("a, button, [role='button'], label, .plate-card, .artist-card, .rec-row, .voice-thumb")
        );

        // Reveal fixed subpage header & bottom nav on edge hover
        if (activeRoute !== "home") {
          const vh = window.innerHeight || 900;
          const nearTop = event.clientY <= 92 || Boolean(targetEl?.closest(".site-header"));
          const nearBottom =
            event.clientY >= vh - 92 ||
            Boolean(targetEl?.closest(".about-pager, .page-footer-pager"));
          appEl.classList.toggle("has-subnav-top-hover", nearTop);
          appEl.classList.toggle("has-subnav-bottom-hover", nearBottom);
        } else {
          appEl.classList.remove("has-subnav-top-hover", "has-subnav-bottom-hover");
        }

        spotlight.classList.toggle("is-interactive", onInteractive);
        spotlight.classList.toggle("is-visible", !onTextInput);

        if (!hasEntered) {
          hasEntered = true;
          currentX = targetX;
          currentY = targetY;
        }

        if (rafId === null) {
          rafId = window.requestAnimationFrame(renderSpotlight);
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      spotlight.classList.remove("is-visible");
    });

    window.addEventListener("blur", () => {
      spotlight.classList.remove("is-visible");
    });
  }

  // =========================================================================
  // Iris Mercer Motion System (Split Line Reveals, Parallax Lerp & Sticky)
  // =========================================================================
  const VOICES = [
    {
      quote:
        "THE SESSION FELT LIKE AN ARGUMENT WITH CONCRETE — AND THE TAPE CAME BACK HITTING CHEST-FIRST.",
      author: "— SØREN FROST, VTX-004",
    },
    {
      quote:
        "NO CLICKS, NO TUNING PASSES. MICS STAYED LIVE IN ROOM A UNTIL THE SPEAKERS BEGAN TO BREATHE.",
      author: "— MIRA VANCE, VTX-002",
    },
    {
      quote:
        "CUTTING DIRECT TO ACETATE KEPT EVERY POLY-RHYTHMIC TRANSIENT THAT DIGITAL LIMITERS USUALLY CRUSH.",
      author: "— TOMASZ KROL, VTX-001",
    },
  ];

  const voicesQuoteEl = document.getElementById("voices-quote");
  const voicesAuthorEl = document.getElementById("voices-author");
  const voiceThumbs = Array.from(document.querySelectorAll("[data-voice-idx]"));

  voiceThumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.voiceIdx);
      const data = VOICES[idx];
      if (!data || !voicesQuoteEl || !voicesAuthorEl) return;

      voiceThumbs.forEach((t, tIdx) => {
        const active = tIdx === idx;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (prefersReducedMotion.matches) {
        voicesQuoteEl.textContent = data.quote;
        voicesAuthorEl.textContent = data.author;
        return;
      }

      voicesQuoteEl.classList.add("is-switching");
      window.setTimeout(() => {
        voicesQuoteEl.textContent = data.quote;
        voicesAuthorEl.textContent = data.author;
        voicesQuoteEl.classList.remove("is-switching");
      }, 240);
    });
  });

  function initRollovers() {
    document.querySelectorAll("[data-rollover]").forEach((el) => {
      if (el.dataset.rolloverReady) return;
      const text = el.textContent.trim();
      if (!text) return;
      el.dataset.rolloverReady = "1";
      el.textContent = "";

      const wrap = document.createElement("span");
      wrap.className = "roll-wrap";
      const track = document.createElement("span");
      track.className = "roll-track";

      const lineA = document.createElement("span");
      lineA.textContent = text;
      const lineB = document.createElement("span");
      lineB.textContent = text;
      lineB.setAttribute("aria-hidden", "true");

      track.append(lineA, lineB);
      wrap.appendChild(track);
      el.appendChild(wrap);
    });
  }

  const splitTargets = Array.from(document.querySelectorAll("[data-split-reveal]"));
  const clipTargets = Array.from(document.querySelectorAll("[data-clip-reveal]"));

  function buildSplitLines() {
    splitTargets.forEach((el) => {
      if (!el.dataset.origHtml) {
        el.dataset.origHtml = el.innerHTML;
      }
      if (el.offsetParent === null) return;
      if (prefersReducedMotion.matches) {
        el.innerHTML = el.dataset.origHtml;
        el.classList.add("is-revealed");
        return;
      }

      const segments = el.dataset.origHtml
        .split(/<br\s*\/?>/i)
        .map((seg) => seg.replace(/\s+/g, " ").trim())
        .filter(Boolean);

      el.innerHTML = "";
      const wordSpans = [];

      segments.forEach((seg, segIdx) => {
        const tmp = document.createElement("div");
        tmp.innerHTML = seg;
        const plainWords = (tmp.textContent || "").trim().split(/\s+/).filter(Boolean);
        plainWords.forEach((word) => {
          const w = document.createElement("span");
          w.style.display = "inline-block";
          w.textContent = word;
          el.appendChild(w);
          el.appendChild(document.createTextNode(" "));
          wordSpans.push({ el: w, segIdx, text: word });
        });
        if (segIdx < segments.length - 1) {
          el.appendChild(document.createElement("br"));
        }
      });

      const lines = [];
      let currentLine = [];
      let lastTop = null;
      let lastSeg = 0;

      wordSpans.forEach((item) => {
        const top = Math.round(item.el.getBoundingClientRect().top);
        if (
          lastTop !== null &&
          (Math.abs(top - lastTop) > 6 || item.segIdx !== lastSeg)
        ) {
          lines.push(currentLine.join(" "));
          currentLine = [];
        }
        currentLine.push(item.text);
        lastTop = top;
        lastSeg = item.segIdx;
      });
      if (currentLine.length > 0) {
        lines.push(currentLine.join(" "));
      }

      el.innerHTML = "";
      lines.forEach((lineText, idx) => {
        const outer = document.createElement("span");
        outer.className = "split-line";
        const inner = document.createElement("span");
        inner.className = "split-line-inner";
        inner.style.setProperty("--split-delay", `${idx * 65}ms`);
        inner.textContent = lineText;
        outer.appendChild(inner);
        el.appendChild(outer);
      });
    });
  }

  let revealObserver = null;
  function initIntersectionReveals() {
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      splitTargets.forEach((el) => el.classList.add("is-revealed"));
      clipTargets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    [...splitTargets, ...clipTargets].forEach((el) => revealObserver.observe(el));
  }

  // Smooth Lerp Scroll Motion Loop (Iris Mercer parallax & pinned sticky titles)
  const parallaxImgs = Array.from(document.querySelectorAll("[data-parallax]")).map((el) => ({
    el,
    speed: Number(el.dataset.parallax) || 0.2,
    currentY: 0,
  }));
  const parallaxBoxes = Array.from(document.querySelectorAll("[data-parallax-box]")).map(
    (el) => ({
      el,
      speed: Number(el.dataset.parallaxBox) || 0.08,
      currentY: 0,
    })
  );
  const scrubXEls = Array.from(document.querySelectorAll("[data-scrub-x]")).map((el) => ({
    el,
    range: Number(el.dataset.scrubX) || -100,
    currentX: 0,
  }));

  const stickySection = document.getElementById("home-sticky-manifesto");
  const stickyTitles = Array.from(document.querySelectorAll("[data-sticky-step]"));
  const stickyFill = document.getElementById("sticky-progress-fill");
  const stickyIndexEl = document.getElementById("sticky-index");
  const stickySwirl = document.getElementById("sticky-swirl-watermark");
  let stickyCurrentProgress = 0;

  function renderScrollMotion() {
    if (prefersReducedMotion.matches || activeRoute !== "home") {
      window.requestAnimationFrame(renderScrollMotion);
      return;
    }

    const vh = window.innerHeight || 900;

    // 1. Parallax scale(1.24) images
    for (let i = 0; i < parallaxImgs.length; i += 1) {
      const item = parallaxImgs[i];
      const box = item.el.parentElement;
      if (!box) continue;
      const rect = box.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > vh + 160) continue;
      const progress = (vh - rect.top) / (vh + rect.height);
      const targetY = (progress - 0.5) * item.speed * rect.height * 0.9;
      item.currentY += (targetY - item.currentY) * 0.068;
      item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0) scale(1.24)`;
    }

    // 2. Overlapping collage box float offsets
    for (let i = 0; i < parallaxBoxes.length; i += 1) {
      const item = parallaxBoxes[i];
      const rect = item.el.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > vh + 160) continue;
      const progress = (vh - rect.top) / (vh + rect.height);
      const targetY = (progress - 0.5) * item.speed * vh * 0.65;
      item.currentY += (targetY - item.currentY) * 0.068;
      item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0)`;
    }

    // 3. Horizontal watermark scrubbing
    for (let i = 0; i < scrubXEls.length; i += 1) {
      const item = scrubXEls[i];
      const anchor = item.el.closest("section") || item.el;
      const rect = anchor.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > vh + 100) continue;
      const progress = (vh - rect.top) / (vh + rect.height);
      const targetX = (progress - 0.5) * item.range;
      item.currentX += (targetX - item.currentX) * 0.068;
      item.el.style.transform = `translate3d(${item.currentX.toFixed(2)}px, 0, 0)`;
    }

    // 4. Pinned Sticky Manifesto 3-step scrubber
    if (stickySection && stickyTitles.length === 3) {
      const rect = stickySection.getBoundingClientRect();
      const scrollable = Math.max(rect.height - vh, 1);
      const rawProgress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      stickyCurrentProgress += (rawProgress - stickyCurrentProgress) * 0.085;

      if (stickyFill) {
        stickyFill.style.transform = `scaleX(${stickyCurrentProgress.toFixed(4)})`;
      }
      if (stickySwirl) {
        stickySwirl.style.transform = `rotate(${(stickyCurrentProgress * 120).toFixed(2)}deg) scale(${(0.85 + stickyCurrentProgress * 0.25).toFixed(3)})`;
      }

      const activeIdx = Math.min(2, Math.floor(stickyCurrentProgress * 3));
      if (stickyIndexEl) {
        stickyIndexEl.textContent = `0${activeIdx + 1} / 03`;
      }

      stickyTitles.forEach((titleEl, idx) => {
        const segStart = idx / 3;
        const segEnd = (idx + 1) / 3;
        const local = (stickyCurrentProgress - segStart) / (segEnd - segStart);
        let opacity = 0;
        let scale = 0.9;
        let yPx = 42;

        if (local >= -0.15 && local <= 1.15) {
          const clamped = Math.min(Math.max(local, 0), 1);
          if (clamped < 0.25) {
            const t = clamped / 0.25;
            opacity = t;
            scale = 0.88 + 0.12 * t;
            yPx = 40 * (1 - t);
          } else if (clamped <= 0.75) {
            opacity = 1;
            scale = 1;
            yPx = 0;
          } else {
            const t = (clamped - 0.75) / 0.25;
            opacity = 1 - t;
            scale = 1 + 0.14 * t;
            yPx = -40 * t;
          }
        }

        titleEl.style.opacity = opacity.toFixed(3);
        titleEl.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        titleEl.classList.toggle("is-active", idx === activeIdx);
      });
    }

    // 5. Girder Scroll-Triggered Word Scrubbing Reveals
    for (let i = 0; i < wordScrubEls.length; i += 1) {
      const item = wordScrubEls[i];
      const rect = item.el.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > vh + 80) continue;
      const startY = vh * 0.88;
      const endY = vh * 0.28;
      const progress = Math.min(Math.max((startY - rect.top) / (startY - endY), 0), 1);
      const totalWords = item.words.length;
      for (let w = 0; w < totalWords; w += 1) {
        const threshold = w / Math.max(totalWords - 1, 1);
        const wordOpacity = progress >= threshold ? 1 : Math.max(0.2, 1 - (threshold - progress) * 4);
        item.words[w].style.opacity = wordOpacity.toFixed(2);
      }
    }

    window.requestAnimationFrame(renderScrollMotion);
  }

  // Build Word-by-Word Scrub Targets (Girder scroll highlight effect)
  const wordScrubEls = Array.from(document.querySelectorAll("[data-word-scrub]")).map((el) => {
    const words = (el.textContent || "").trim().split(/\s+/).filter(Boolean);
    el.innerHTML = "";
    const spans = words.map((w, idx) => {
      const span = document.createElement("span");
      span.className = "scrub-word";
      span.textContent = w;
      el.appendChild(span);
      if (idx < words.length - 1) el.appendChild(document.createTextNode(" "));
      return span;
    });
    return { el, words: spans };
  });

  // Live Copenhagen Studio Telemetry Clocks (Girder + Averill footer signature)
  const floatingClockEl = document.getElementById("floating-clock-pill");
  const footerClockEl = document.getElementById("footer-clock-cph");
  function updateStudioClocks() {
    let timeStr = "04:00:00";
    try {
      timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Copenhagen",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      const now = new Date();
      timeStr = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
    }
    if (floatingClockEl) floatingClockEl.textContent = `CPH // ON ${timeStr}`;
    if (footerClockEl) footerClockEl.textContent = `COPENHAGEN, DK ${timeStr}`;
  }
  updateStudioClocks();
  window.setInterval(updateStudioClocks, 1000);

  let resizeTimer = null;
  let lastViewportWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastViewportWidth) < 8) return;
    lastViewportWidth = window.innerWidth;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildSplitLines();
    }, 180);
  });

  // Initialize populated modules & route
  initRollovers();
  renderRelease("VTX-001");
  renderArtist("frost");
  renderBag();
  syncFromHash();

  function bootVisuals() {
    buildSplitLines();
    initIntersectionReveals();
    window.requestAnimationFrame(renderScrollMotion);
    revealSite();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(bootVisuals);
  } else {
    bootVisuals();
  }
})();
