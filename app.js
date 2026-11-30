import { STUDIO_CONFIG } from "./config.js";
import { PROJECTS, MOTION_PROJECTS } from "./projects.js";

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isVideo(src = "") {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(src);
}

/* ================================
   1. Load Extracted Vector Logos
   ================================ */
async function hydrateBrandSVGs() {
  try {
    const [fullRes, markRes] = await Promise.all([
      fetch("./assets/logo-full.svg"),
      fetch("./assets/logo-mark.svg"),
    ]);
    const [fullSvg, markSvg] = await Promise.all([fullRes.text(), markRes.text()]);

    const headerLogo = document.getElementById("headerLogo");
    const footerLogo = document.getElementById("footerLogo");

    if (headerLogo) {
      headerLogo.innerHTML = `<span class="brand-logo-full">${fullSvg}</span><span class="brand-logo-mark">${markSvg}</span>`;
    }
    if (footerLogo) footerLogo.innerHTML = fullSvg;
  } catch (err) {
    console.warn("Could not load brand SVGs:", err);
  }
}

function initOpeningSequence() {
  const strip = document.getElementById("heroStrip");
  if (!strip) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    strip.classList.add("is-entered");
    return;
  }

  // Glide the logo strip in smoothly right after the hero text fades up
  setTimeout(() => {
    strip.classList.add("is-entered");
  }, 260);
}

/* ================================
   2. Wire Global Contact Links
   ================================ */
function hydrateContacts() {
  const { whatsappNumber, whatsappPrefill, telegramUsername, email, emailSubject } = STUDIO_CONFIG.contact;
  const urls = {
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`,
    telegram: `https://t.me/${telegramUsername}`,
    email: `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`,
  };

  document.querySelectorAll("[data-channel]").forEach((el) => {
    const ch = el.getAttribute("data-channel");
    if (urls[ch]) el.setAttribute("href", urls[ch]);
  });

  const footerEmailLink = document.getElementById("footerEmailLink");
  if (footerEmailLink) {
    footerEmailLink.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        // Fallback to mailto link naturally
      }
    });
  }
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ================================
   2b. Slide-out Side Drawer Menu
   ================================ */
function initSideDrawer() {
  const toggleBtn = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("drawerClose");
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const accordion = document.getElementById("portfolioAccordion");
  const portfolioToggle = document.getElementById("portfolioToggle");
  const portfolioYears = document.getElementById("portfolioYears");

  if (!toggleBtn || !drawer || !backdrop) return;

  // Populate yearly Logo Portfolio PDFs from config.js
  if (portfolioYears) {
    const years = STUDIO_CONFIG.portfolioPdfs || [
      { year: "2025–2026", pdfUrl: "" },
      { year: "2026–2027", pdfUrl: "" },
    ];

    portfolioYears.innerHTML = years
      .map((item) => {
        if (item.pdfUrl) {
          return `
            <a class="drawer-year-btn" href="${escapeHtml(item.pdfUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(item.year)}</span>
              <span class="drawer-year-tag">PDF ↗</span>
            </a>
          `;
        }
        return `
          <button type="button" class="drawer-year-btn" data-pending-year="${escapeHtml(item.year)}">
            <span>${escapeHtml(item.year)}</span>
            <span class="drawer-year-tag">PDF</span>
          </button>
        `;
      })
      .join("");

    portfolioYears.querySelectorAll("[data-pending-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = btn.getAttribute("data-pending-year");
        showToast(`${yr} Logo Portfolio PDF — coming soon`);
      });
    });
  }

  function openDrawer() {
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!drawer.classList.contains("is-open")) {
        backdrop.hidden = true;
      }
    }, 300);
  }

  toggleBtn.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  if (portfolioToggle && portfolioYears && accordion) {
    portfolioToggle.addEventListener("click", () => {
      const expanded = portfolioToggle.getAttribute("aria-expanded") === "true";
      portfolioToggle.setAttribute("aria-expanded", String(!expanded));
      accordion.classList.toggle("is-expanded", !expanded);
      portfolioYears.hidden = expanded;
    });
  }
}

/* ================================
   3. Brand Guideline Modal
   ================================ */
const guidelineModal = document.getElementById("guidelineModal");

function closeGuideline(updateHash = true) {
  if (!guidelineModal || guidelineModal.hidden) return;
  guidelineModal.hidden = true;
  document.body.style.overflow = "";
  if (updateHash && window.location.hash.startsWith("#guideline/")) {
    history.replaceState(null, "", "#work");
  }
}

function openGuideline(projectId, updateHash = true) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  if (idx === -1 || !guidelineModal) return;

  const p = PROJECTS[idx];
  const g = p.guideline || {};

  const swatchesHtml = (g.colors || [])
    .map(
      (c) => `
      <button type="button" class="guideline-swatch" data-copy-hex="${escapeHtml(c.hex)}" title="Copy ${escapeHtml(c.hex)}">
        <span class="swatch-chip" style="background:${escapeHtml(c.hex)}"></span>
        <span class="swatch-name">${escapeHtml(c.name)}</span>
        <span class="swatch-hex">${escapeHtml(c.hex)}</span>
      </button>
    `
    )
    .join("");

  const appsHtml = (g.applications || [])
    .map((app) => `<span class="guideline-tag">${escapeHtml(app)}</span>`)
    .join("");

  guidelineModal.innerHTML = `
    <div class="guideline-sheet">
      <div class="guideline-topbar">
        <span class="guideline-topbar-meta">Brand Guideline · ${String(idx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}</span>
        <div class="guideline-topbar-actions">
          <button type="button" class="guideline-close-btn" id="closeGuidelineBtn" aria-label="Close guideline">Close ✕</button>
        </div>
      </div>

      <div class="guideline-body">
        <div class="guideline-preview">
          <img src="${escapeHtml(p.media)}" alt="${escapeHtml(p.client)} brand guideline visual" />
        </div>

        <div class="guideline-content">
          <div>
            <p class="guideline-topbar-meta">${escapeHtml(p.scope)} · ${escapeHtml(p.year)}</p>
            <h2 class="guideline-title" id="guidelineTitle">${escapeHtml(p.client)}</h2>
          </div>

          <p class="guideline-summary">${escapeHtml(g.summary || p.description)}</p>

          ${g.clearSpace ? `
            <div class="guideline-block">
              <p class="guideline-block-label">Clear Space &amp; Minimum Size</p>
              <p class="guideline-block-text">${escapeHtml(g.clearSpace)}</p>
            </div>
          ` : ""}

          ${swatchesHtml ? `
            <div class="guideline-block">
              <p class="guideline-block-label">Color Palette (Click to Copy)</p>
              <div class="guideline-swatches">${swatchesHtml}</div>
            </div>
          ` : ""}

          ${g.typography ? `
            <div class="guideline-block">
              <p class="guideline-block-label">Typography</p>
              <p class="guideline-block-text">${escapeHtml(g.typography)}</p>
            </div>
          ` : ""}

          ${appsHtml ? `
            <div class="guideline-block">
              <p class="guideline-block-label">Brand Applications</p>
              <div class="guideline-tags">${appsHtml}</div>
            </div>
          ` : ""}

          ${g.pdfUrl ? `
            <a class="guideline-pdf-link" href="${escapeHtml(g.pdfUrl)}" target="_blank" rel="noopener noreferrer">
              Open Full Brand Book PDF ↗
            </a>
          ` : ""}
        </div>
      </div>
    </div>
  `;

  guidelineModal.hidden = false;
  document.body.style.overflow = "hidden";

  if (updateHash) {
    history.replaceState(null, "", `#guideline/${p.id}`);
  }

  guidelineModal.querySelector("#closeGuidelineBtn")?.addEventListener("click", () => closeGuideline());

  guidelineModal.querySelectorAll("[data-copy-hex]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hex = btn.getAttribute("data-copy-hex");
      try {
        await navigator.clipboard.writeText(hex);
        showToast(`Copied ${hex}`);
      } catch {
        showToast(hex);
      }
    });
  });
}

function initGuidelineModal() {
  if (!guidelineModal) return;

  guidelineModal.addEventListener("click", (e) => {
    if (e.target === guidelineModal) closeGuideline();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGuideline();
  });

  const syncFromHash = () => {
    const m = window.location.hash.match(/^#guideline\/([a-z0-9-]+)$/i);
    if (m) {
      openGuideline(m[1], false);
    } else if (!guidelineModal.hidden) {
      closeGuideline(false);
    }
  };

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
}

/* ================================
   3b. Hero Interactive Logo Strip
   (Wise.design hover-expand strip)
   ================================ */
let workStackSection = null;

function initHeroLogoStrip() {
  const strip = document.getElementById("heroStrip");
  if (!strip || !PROJECTS.length) return;

  const items = PROJECTS.map((project, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hero-strip-item";
    btn.style.setProperty("--item-bg", project.bg || "#163300");
    btn.setAttribute("aria-label", `${project.client} — Jump to project`);
    btn.innerHTML = `
      <span class="hero-strip-media">
        <img src="${escapeHtml(project.media)}" alt="${escapeHtml(project.client)}" loading="eager" decoding="async" />
      </span>
      <span class="hero-strip-meta">
        <span class="hero-strip-title">${escapeHtml(project.client)}</span>
        <span class="hero-strip-scope">${escapeHtml(project.scope)}</span>
      </span>
    `;
    strip.appendChild(btn);
    return { btn, project, idx };
  });

  const DESKTOP_SHIFT = 78; // (274 - 118) / 2
  let activeIndex = -1;

  function setActive(index) {
    activeIndex = index;
    const isMobile = window.innerWidth <= 768;

    items.forEach(({ btn }, i) => {
      const isCurrent = i === activeIndex;
      btn.classList.toggle("is-active", isCurrent);

      if (isMobile || activeIndex === -1) {
        btn.style.transform = "";
      } else if (i < activeIndex) {
        btn.style.transform = `translateX(-${DESKTOP_SHIFT}px)`;
      } else if (i > activeIndex) {
        btn.style.transform = `translateX(${DESKTOP_SHIFT}px)`;
      } else {
        btn.style.transform = "translateX(0)";
      }
    });
  }

  function jumpToProject(idx) {
    if (workStackSection?.scrollToIndex) {
      workStackSection.scrollToIndex(idx);
    } else {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  items.forEach(({ btn, idx }) => {
    btn.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) setActive(idx);
    });

    btn.addEventListener("focus", () => {
      if (window.innerWidth > 768) setActive(idx);
    });

    btn.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        if (activeIndex === idx) {
          jumpToProject(idx);
        } else {
          setActive(idx);
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      } else {
        jumpToProject(idx);
      }
    });
  });

  strip.addEventListener("mouseleave", () => {
    if (window.innerWidth > 768) setActive(-1);
  });

  strip.addEventListener("focusout", (e) => {
    if (window.innerWidth > 768 && !strip.contains(e.relatedTarget)) {
      setActive(-1);
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (activeIndex !== -1) setActive(activeIndex);
    },
    { passive: true }
  );
}

/* ================================
   4. Build Stacking Card Sections
   ================================ */
function buildVisualContent(project) {
  const src = project.media || "";
  if (isVideo(src)) {
    return `
      <div class="video-wrap">
        <video src="${escapeHtml(src)}" autoplay loop muted playsinline preload="auto"
          aria-label="${escapeHtml(project.client)}"
          ${project.hasAudio ? 'data-has-audio="true"' : ""}
        ></video>
        ${project.hasAudio ? `<button type="button" class="sound-btn" aria-label="Toggle sound" title="Click to toggle sound">
          <span class="sound-icon sound-icon--muted" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
          </span>
          <span class="sound-icon sound-icon--on" aria-hidden="true" style="display:none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          </span>
        </button>` : ""}
      </div>
    `;
  }
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(project.client)} — ${escapeHtml(project.title)}" loading="eager" decoding="async" />`;
}

function wireAudioButtons(deckEl) {
  deckEl.querySelectorAll(".video-wrap video").forEach((video) => {
    const syncFit = () => {
      const box = video.closest(".stack-card-visual");
      if (box && video.videoWidth > video.videoHeight) {
        box.classList.add("stack-card-visual--landscape");
      }
      video.style.objectFit = "cover";
    };
    if (video.readyState >= 1) {
      syncFit();
    } else {
      video.addEventListener("loadedmetadata", syncFit, { once: true });
    }
  });

  deckEl.querySelectorAll(".sound-btn").forEach((btn) => {
    const wrap = btn.closest(".video-wrap");
    const video = wrap?.querySelector("video");
    if (!video) return;

    btn.addEventListener("click", () => {
      const willUnmute = video.muted;

      // Mute all other videos first so audio tracks don't overlap
      if (willUnmute) {
        document.querySelectorAll(".video-wrap video").forEach((other) => {
          if (other !== video && !other.muted) {
            other.muted = true;
            const otherBtn = other.closest(".video-wrap")?.querySelector(".sound-btn");
            if (otherBtn) {
              otherBtn.querySelector(".sound-icon--muted").style.display = "";
              otherBtn.querySelector(".sound-icon--on").style.display = "none";
              otherBtn.classList.remove("is-on");
            }
          }
        });
      }

      video.muted = !willUnmute;
      if (willUnmute && video.paused) video.play().catch(() => {});

      btn.querySelector(".sound-icon--muted").style.display = video.muted ? "" : "none";
      btn.querySelector(".sound-icon--on").style.display = video.muted ? "none" : "";
      btn.classList.toggle("is-on", !video.muted);
    });
  });
}

function createStackSection({ trackId, stickyId, deckId, items }) {
  const track = document.getElementById(trackId);
  const stickyEl = document.getElementById(stickyId);
  const deck = document.getElementById(deckId);
  const count = items.length;
  if (!track || !stickyEl || !deck || !count) return null;

  const cardEls = items.map((project, idx) => {
    const card = document.createElement("article");
    card.className = "stack-card";
    card.dataset.stackingCard = String(idx);
    card.style.zIndex = String(idx + 1);
    card.style.setProperty("--card-bg", project.bg || "#9FE870");
    card.style.setProperty("--card-ink", project.ink || "#163300");

    const guidelineControl = project.guidelineUrl
      ? `<a class="guideline-link-btn" href="${escapeHtml(project.guidelineUrl)}" target="_blank" rel="noopener noreferrer"><span>Brand Guideline ↗</span></a>`
      : project.guideline
      ? `<button type="button" class="guideline-link-btn" data-guideline-id="${escapeHtml(project.id)}"><span>Brand Guideline ↗</span></button>`
      : "";

    card.innerHTML = `
      <div class="stack-card-info">
        <div class="stack-card-top">
          <div class="stack-card-meta">
            <span>${escapeHtml(project.scope)}</span>
            <span>· ${escapeHtml(project.year)}</span>
          </div>
          <h3 class="stack-card-headline">${escapeHtml(project.client)}</h3>
          <p class="stack-card-subtitle">${escapeHtml(project.title)}</p>
        </div>

        <div class="stack-card-details">
          <p class="stack-card-desc">${escapeHtml(project.description)}</p>
          ${guidelineControl}
        </div>
      </div>

      <div class="stack-card-visual${project.landscape ? " stack-card-visual--landscape" : ""}">
        ${buildVisualContent(project)}
      </div>
    `;

    deck.appendChild(card);
    return card;
  });

  deck.querySelectorAll("[data-guideline-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGuideline(btn.getAttribute("data-guideline-id"));
    });
  });

  wireAudioButtons(deck);

  let cardGap = 24;
  let cardHeight = 560;
  let travel = 1;

  function measure() {
    cardGap = window.innerWidth <= 768 ? 16 : 24;
    cardHeight = stickyEl.offsetHeight || 560;
    const step = cardHeight + cardGap;
    travel = Math.max(1, (count - 1) * step);
    track.style.height = `${cardHeight + travel}px`;
  }

  function update() {
    const rect = track.getBoundingClientRect();
    const stickyTop = parseFloat(getComputedStyle(stickyEl).top) || 100;
    const rawProgress = Math.min(1, Math.max(0, (stickyTop - rect.top) / travel));
    const progressIndex = rawProgress * (count - 1);
    const step = cardHeight + cardGap;

    for (let i = 0; i < count; i++) {
      if (i === 0) {
        cardEls[i].style.transform = "translate3d(0, 0, 0)";
        continue;
      }
      const offset = Math.max(0, i - progressIndex) * step;
      cardEls[i].style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }
  }

  function scrollToIndex(idx) {
    measure();
    const clampedIdx = Math.max(0, Math.min(count - 1, idx));
    const stickyTop = parseFloat(getComputedStyle(stickyEl).top) || 100;
    const trackDocTop = track.getBoundingClientRect().top + window.scrollY;
    const targetProgress = count > 1 ? clampedIdx / (count - 1) : 0;
    const targetY = trackDocTop - stickyTop + targetProgress * travel;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  }

  return { measure, update, scrollToIndex };
}

function initAllStackSections() {
  const topbar = document.getElementById("topbar");
  const switcherPills = Array.from(document.querySelectorAll("#topbarSwitcher .switcher-pill"));
  const motionSectionEl = document.getElementById("motion");

  workStackSection = createStackSection({
    trackId: "workTrack",
    stickyId: "workSticky",
    deckId: "workDeck",
    items: PROJECTS,
  });

  const motionStackSection = createStackSection({
    trackId: "motionTrack",
    stickyId: "motionSticky",
    deckId: "motionDeck",
    items: MOTION_PROJECTS,
  });

  const sections = [workStackSection, motionStackSection].filter(Boolean);

  function syncSwitcher() {
    if (!switcherPills.length || !motionSectionEl) return;
    const motionTop = motionSectionEl.getBoundingClientRect().top;
    const activeSection = motionTop <= window.innerHeight * 0.45 ? "motion" : "work";
    switcherPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.section === activeSection);
    });
  }

  switcherPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      switcherPills.forEach((p) => p.classList.toggle("is-active", p === pill));
    });
  });

  function updateAll() {
    topbar?.classList.toggle("is-scrolled", window.scrollY > 24);
    sections.forEach((s) => s.update());
    syncSwitcher();
  }

  function measureAll() {
    sections.forEach((s) => s.measure());
    updateAll();
  }

  let ticking = false;
  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateAll();
        ticking = false;
      });
    }
  }

  measureAll();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", measureAll, { passive: true });
}

/* ================================
   Init
   ================================ */
hydrateBrandSVGs();
hydrateContacts();
initSideDrawer();
initGuidelineModal();
initAllStackSections();
initHeroLogoStrip();
initOpeningSequence();
