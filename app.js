import { STUDIO_CONFIG } from "./config.js?v=9";
import { HERO_SLIDES, PROJECTS, MOTION_PROJECTS, SHOWCASE_SLIDES, STORE_PRODUCTS } from "./projects.js?v=17";
import { LANGUAGES, TRANSLATIONS, getSavedLang, setSavedLang } from "./i18n.js?v=22";
import { BRAND_PALETTES, PALETTE_CATEGORIES } from "./palettes-data.js?v=2";

let currentLang = getSavedLang();
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || "";
}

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
  const { whatsappNumber, whatsappPrefill, telegramUsername, email, emailSubject, instagramUrl, behanceUrl } = STUDIO_CONFIG.contact;
  const urls = {
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`,
    telegram: `https://t.me/${telegramUsername}`,
    email: `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`,
    instagram: instagramUrl || "https://www.instagram.com/theonegrain",
    behance: behanceUrl || "https://www.behance.net/throughonegrain",
  };

  document.querySelectorAll("[data-channel]").forEach((el) => {
    const ch = el.getAttribute("data-channel");
    if (urls[ch]) el.setAttribute("href", urls[ch]);
  });

  ["footerEmailLink", "contactEmailCard"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        // Fallback to mailto link naturally
      }
    });
  });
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
   2a. Favorites / Saved Styles Store
   ================================ */
const FAV_STORAGE_KEY = "onegrain_favorites";
const HEART_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

function getFavoriteKeys() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === "string") : [];
  } catch {
    return [];
  }
}

function saveFavoriteKeys(keys) {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(keys));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function resolveFavoriteItem(key) {
  if (key.startsWith("work:")) {
    const id = key.slice(5);
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const p = PROJECTS[idx];
    return {
      key,
      section: "work",
      sectionLabel: t("navBrandIdentity") || "Brand Identity",
      idx,
      client: p.client,
      scope: p.logoType || p.scope,
      bg: p.bg,
      media: p.media,
      isVideo: false,
    };
  }
  if (key.startsWith("motion:")) {
    const idx = Number(key.slice(7));
    const p = MOTION_PROJECTS[idx];
    if (!p) return null;
    return {
      key,
      section: "motion",
      sectionLabel: t("navLogoMotion") || "Logo Motion",
      idx,
      client: p.client,
      scope: p.scope,
      bg: p.bg,
      media: p.media,
      isVideo: true,
    };
  }
  return null;
}

function getFavoriteItems() {
  return getFavoriteKeys().map(resolveFavoriteItem).filter(Boolean);
}

function buildFavoriteMessage(items, customNote = "") {
  const list = items.map((item) => `• ${item.client} (${item.sectionLabel})`).join("\n");
  const note = customNote.trim();

  if (currentLang === "ku") {
    const tail = note || "دەمانەوێت لەسەر ئەم ستایلە کارێک بۆ براندەکەمان بکەن.";
    return `سڵاو One Grain! ستایلی ئەم کارانەمان زۆر پێ جوانە:\n${list}\n\n${tail}`;
  }
  if (currentLang === "ar") {
    const tail = note || "نود تصميم هوية لعلامتنا التجارية بهذا الأسلوب.";
    return `مرحباً One Grain! أعجبنا كثيراً أسلوب هذه الأعمال:\n${list}\n\n${tail}`;
  }
  if (currentLang === "de") {
    const tail = note || "Wir wünschen uns eine Markenidentität in dieser Richtung.";
    return `Hallo One Grain! Der Stil dieser Projekte gefällt uns sehr:\n${list}\n\n${tail}`;
  }
  if (currentLang === "tr") {
    const tail = note || "Markamız için bu tarzda bir tasarım istiyoruz.";
    return `Merhaba One Grain! Bu çalışmaların stilini çok beğendik:\n${list}\n\n${tail}`;
  }
  const tail = note || "We'd love to create something in this direction for our brand.";
  return `Hi One Grain! We love the style of these projects:\n${list}\n\n${tail}`;
}

function syncFavoriteUI() {
  const keys = new Set(getFavoriteKeys().filter((k) => resolveFavoriteItem(k)));
  const count = keys.size;

  const favToggle = document.getElementById("favToggle");
  const favBadge = document.getElementById("favBadge");
  if (favToggle) {
    favToggle.classList.toggle("has-favs", count > 0);
  }
  if (favBadge) {
    favBadge.textContent = String(count);
    favBadge.hidden = count === 0;
  }

  document.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    const isFav = keys.has(btn.getAttribute("data-fav-key"));
    btn.classList.toggle("is-favorited", isFav);
    btn.setAttribute("aria-pressed", String(isFav));
  });
}

function toggleFavorite(key) {
  const keys = getFavoriteKeys();
  const idx = keys.indexOf(key);
  let added = false;
  if (idx === -1) {
    keys.push(key);
    added = true;
  } else {
    keys.splice(idx, 1);
  }
  saveFavoriteKeys(keys);
  syncFavoriteUI();
  showToast(added ? t("favAdded") : t("favRemoved"));
  return added;
}

function clearFavorites() {
  saveFavoriteKeys([]);
  syncFavoriteUI();
}

/* ================================
   2b. Unified Navigation Experience
   (Hover Curtains, Live Search, Mobile 2-Line Sheet, Smooth Page Transitions)
   ================================ */
let workStackSection = null;
let motionStackSection = null;
const HOME_WORK_LIMIT = 3;

function navigateWithTransition(href) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    window.location.href = href;
    return;
  }
  document.body.classList.add("is-page-leaving");
  setTimeout(() => {
    window.location.href = href;
  }, 220);
}

function jumpToStackItem(section, idx) {
  const targetSection = section === "motion" ? motionStackSection : workStackSection;
  if (targetSection?.scrollToIndex) {
    targetSection.scrollToIndex(idx);
  } else if (section === "work") {
    const project = PROJECTS[idx];
    const targetHash = project ? `#logo-${project.id}` : "";
    navigateWithTransition(`./logos.html${targetHash}`);
  } else {
    navigateWithTransition(`./index.html#project=${section}:${idx}`);
  }
}

function initPageTransitions() {
  document.querySelectorAll("a[data-page-transition]").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      e.preventDefault();
      navigateWithTransition(href);
    });
  });

  // Reset if user navigates back via browser bfcache
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-page-leaving");
  });
}

function initNavigationExperience() {
  const topbar = document.getElementById("topbar");
  const curtain = document.getElementById("navCurtain");
  const curtainInner = document.getElementById("navCurtainInner");
  const scrim = document.getElementById("navScrim");
  const searchToggle = document.getElementById("searchToggle");
  const favToggle = document.getElementById("favToggle");
  const langToggle = document.getElementById("langToggle");
  const navTriggers = Array.from(document.querySelectorAll("#topbarNav [data-menu]"));

  const menuToggle = document.getElementById("menuToggle");
  const mobileSheet = document.getElementById("mobileSheet");
  const mobileWorkList = document.getElementById("mobileWorkList");
  const mobileMotionList = document.getElementById("mobileMotionList");
  const mobilePortfolioList = document.getElementById("mobilePortfolioList");

  const portfolioYears = STUDIO_CONFIG.portfolioPdfs || [
    { year: "2025–2026", pdfUrl: "" },
    { year: "2026–2027", pdfUrl: "" },
  ];

  const allSearchable = [
    ...PROJECTS.map((p, idx) => ({
      section: "work",
      sectionLabel: "Brand Identity",
      idx,
      client: p.client,
      title: p.title,
      scope: p.scope,
      year: p.year,
      bg: p.bg,
      media: p.media,
      isVideo: false,
      searchText: `${p.client} ${p.title} ${p.scope} ${p.description} ${p.id}`.toLowerCase(),
    })),
    ...MOTION_PROJECTS.map((p, idx) => ({
      section: "motion",
      sectionLabel: "Logo Motion",
      idx,
      client: p.client,
      title: p.title,
      scope: p.scope,
      year: p.year,
      bg: p.bg,
      media: p.media,
      isVideo: true,
      searchText: `${p.client} ${p.title} ${p.scope} ${p.description}`.toLowerCase(),
    })),
  ];

  let activeMenu = null;
  let closeTimer = null;

  function setScrimVisible(visible) {
    if (!scrim) return;
    if (visible) {
      scrim.hidden = false;
      requestAnimationFrame(() => scrim.classList.add("is-open"));
    } else {
      scrim.classList.remove("is-open");
      setTimeout(() => {
        if (!curtain?.classList.contains("is-open")) {
          scrim.hidden = true;
        }
      }, 280);
    }
  }

  function closeCurtain() {
    clearTimeout(closeTimer);
    activeMenu = null;
    curtain?.classList.remove("is-open");
    curtain?.setAttribute("aria-hidden", "true");
    topbar?.classList.remove("is-curtain-open");
    searchToggle?.classList.remove("is-active");
    searchToggle?.setAttribute("aria-expanded", "false");
    favToggle?.classList.remove("is-active");
    favToggle?.setAttribute("aria-expanded", "false");
    langToggle?.classList.remove("is-active");
    langToggle?.setAttribute("aria-expanded", "false");
    navTriggers.forEach((t) => t.classList.remove("is-active"));
    setScrimVisible(false);
  }

  function renderWorkMenu() {
    const cards = PROJECTS.map(
      (p, idx) => `
      <button type="button" class="curtain-card" data-jump-section="work" data-jump-idx="${idx}">
        <span class="curtain-thumb" style="--thumb-bg:${escapeHtml(p.bg || "#163300")}">
          <img src="${escapeHtml(p.media)}" alt="${escapeHtml(p.client)}" loading="lazy" />
        </span>
        <span class="curtain-card-text">
          <span class="curtain-card-title">${escapeHtml(p.client)}</span>
          <span class="curtain-card-sub">${escapeHtml(p.scope)}</span>
        </span>
      </button>
    `
    ).join("");

    return `
      <p class="curtain-eyebrow">${escapeHtml(t("navBrandIdentity"))} · ${PROJECTS.length}</p>
      <div class="curtain-grid">${cards}</div>
      <div class="curtain-footer">
        <a href="./logos.html" class="curtain-all-link" data-close-curtain data-page-transition>${escapeHtml(t("allLogosBtn"))} →</a>
      </div>
    `;
  }

  function renderMotionMenu() {
    const items = MOTION_PROJECTS.map(
      (p, idx) => `
      <button type="button" class="curtain-text-item" data-jump-section="motion" data-jump-idx="${idx}">
        <span class="curtain-text-title">${escapeHtml(p.client)}</span>
        <span class="curtain-text-sub">${escapeHtml(p.scope)}</span>
      </button>
    `
    ).join("");

    return `
      <p class="curtain-eyebrow">${escapeHtml(t("navLogoMotion"))}</p>
      <div class="curtain-list">${items}</div>
      <div class="curtain-footer">
        <a href="./motions.html" class="curtain-all-link" data-close-curtain data-page-transition>${escapeHtml(t("allLogoMotionsBtn"))} →</a>
      </div>
    `;
  }

  function renderPortfolioMenu() {
    const items = portfolioYears
      .map((item) => {
        const shortYear = (item.year.match(/(\d{2})\s*$/) || ["", item.year])[1];
        if (item.pdfUrl) {
          return `
            <a class="curtain-text-item" href="${escapeHtml(item.pdfUrl)}" target="_blank" rel="noopener noreferrer" data-close-curtain>
              <span class="curtain-text-title">${escapeHtml(t("navLogoPortfolio"))}</span>
              <span class="curtain-text-year">${escapeHtml(shortYear)}</span>
              <span class="curtain-text-sub">${escapeHtml(item.year)}</span>
            </a>
          `;
        }
        return `
          <button type="button" class="curtain-text-item" data-pending-year="${escapeHtml(item.year)}">
            <span class="curtain-text-title">${escapeHtml(t("navLogoPortfolio"))}</span>
            <span class="curtain-text-year">${escapeHtml(shortYear)}</span>
            <span class="curtain-text-sub">${escapeHtml(item.year)}</span>
          </button>
        `;
      })
      .join("");

    return `
      <p class="curtain-eyebrow">${escapeHtml(t("navLogoPortfolio"))}</p>
      <div class="curtain-list">${items}</div>
    `;
  }

  function renderLangMenu() {
    const items = LANGUAGES.map(
      (l) => `
      <button type="button" class="curtain-text-item" data-select-lang="${l.code}">
        <span class="curtain-text-title">${escapeHtml(l.label)}</span>
        ${l.code === currentLang ? `<span class="curtain-text-sub">✓</span>` : ""}
      </button>
    `
    ).join("");

    return `
      <p class="curtain-eyebrow">Language</p>
      <div class="curtain-list">${items}</div>
    `;
  }

  function renderAboutMenu() {
    return `
      <p class="curtain-eyebrow">${escapeHtml(t("aboutCurtainEyebrow"))}</p>
      <div class="curtain-about-wrap">
        <p class="curtain-about-lead">${escapeHtml(t("aboutCurtainLead"))}</p>
        <p class="curtain-about-sub">${escapeHtml(t("aboutCurtainSub"))}</p>
        <a href="./about.html" class="curtain-see-more" data-close-curtain data-page-transition>${escapeHtml(t("seeMore"))}</a>
      </div>
    `;
  }

  function renderStoreMenu() {
    const cards = (STORE_PRODUCTS || [])
      .map(
        (item) => `
      <a href="./store.html" class="curtain-card" data-close-curtain data-page-transition>
        <span class="curtain-thumb" style="--thumb-bg:${escapeHtml(item.bg || "#f5f5f7")}">
          <img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </span>
        <span class="curtain-card-text">
          <span class="curtain-card-title">${escapeHtml(item.title)}</span>
          <span class="curtain-card-sub">${item.price > 0 ? `$${escapeHtml(item.price)}` : "Free"} · ${escapeHtml(item.category)}</span>
        </span>
      </a>
    `
      )
      .join("");

    return `
      <p class="curtain-eyebrow">${escapeHtml(t("navStore"))}</p>
      <div class="curtain-grid">${cards}</div>
      <div class="curtain-footer">
        <a href="./store.html" class="curtain-all-link" data-close-curtain data-page-transition>${escapeHtml(t("storeVisitBtn"))}</a>
      </div>
    `;
  }

  function renderSearchResults(query = "") {
    const q = query.trim().toLowerCase();
    const matches = q
      ? allSearchable.filter((item) => item.searchText.includes(q))
      : allSearchable.slice(0, 6);

    if (!matches.length) {
      return `<p class="search-empty">${escapeHtml(t("searchNoResults"))} "${escapeHtml(query.trim())}".</p>`;
    }

    const label = q ? `${matches.length}` : t("searchQuickLinks");

    const cards = matches
      .map(
        (item) => `
      <button type="button" class="curtain-card" data-jump-section="${item.section}" data-jump-idx="${item.idx}">
        <span class="curtain-thumb" style="--thumb-bg:${escapeHtml(item.bg || "#163300")}">
          ${item.isVideo ? "▶" : `<img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.client)}" loading="lazy" />`}
        </span>
        <span class="curtain-card-text">
          <span class="curtain-card-title">${escapeHtml(item.client)}</span>
          <span class="curtain-card-sub">${escapeHtml(item.sectionLabel)} · ${escapeHtml(item.scope)}</span>
        </span>
      </button>
    `
      )
      .join("");

    return `
      <p class="curtain-eyebrow">${escapeHtml(label)}</p>
      <div class="curtain-grid">${cards}</div>
    `;
  }

  function renderSearchMenu() {
    return `
      <div class="search-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7.2" />
          <line x1="20.5" y1="20.5" x2="16.2" y2="16.2" />
        </svg>
        <input type="search" class="search-input" id="projectSearchInput" placeholder="${escapeHtml(t("searchPlaceholder"))}" autocomplete="off" spellcheck="false" />
      </div>
      <div id="searchResultsWrap">${renderSearchResults("")}</div>
    `;
  }

  function renderFavoritesMenu() {
    const items = getFavoriteItems();
    if (!items.length) {
      return `
        <div class="fav-curtain-head">
          <p class="curtain-eyebrow">${escapeHtml(t("favTitle"))}</p>
        </div>
        <p class="fav-empty">${escapeHtml(t("favEmpty"))}</p>
      `;
    }

    const cards = items
      .map(
        (item) => `
      <div class="fav-item-row">
        <button type="button" class="curtain-card" data-jump-section="${item.section}" data-jump-idx="${item.idx}">
          <span class="curtain-thumb" style="--thumb-bg:${escapeHtml(item.bg || "#163300")}">
            ${item.isVideo ? "▶" : `<img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.client)}" loading="lazy" />`}
          </span>
          <span class="curtain-card-text">
            <span class="curtain-card-title">${escapeHtml(item.client)}</span>
            <span class="curtain-card-sub">${escapeHtml(item.sectionLabel)} · ${escapeHtml(item.scope)}</span>
          </span>
        </button>
        <button type="button" class="fav-remove-btn" data-fav-remove="${escapeHtml(item.key)}" aria-label="Remove ${escapeHtml(item.client)}">✕</button>
      </div>
    `
      )
      .join("");

    return `
      <div class="fav-curtain-head">
        <p class="curtain-eyebrow">${escapeHtml(t("favTitle"))} · ${items.length}</p>
        <button type="button" class="fav-clear-btn" id="favClearBtn">${escapeHtml(t("favClear"))}</button>
      </div>
      <div class="fav-grid">${cards}</div>
      <div class="fav-actions">
        <a class="fav-send-btn fav-send-btn--primary" href="./favorites.html" data-close-curtain data-page-transition>${escapeHtml(t("favOpenToSend"))}</a>
      </div>
    `;
  }

  function bindCurtainActions() {
    if (!curtainInner) return;

    curtainInner.querySelectorAll("[data-jump-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = btn.getAttribute("data-jump-section");
        const idx = Number(btn.getAttribute("data-jump-idx"));
        closeCurtain();
        jumpToStackItem(sec, idx);
      });
    });

    curtainInner.querySelectorAll("[data-pending-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = btn.getAttribute("data-pending-year");
        showToast(`${yr} Logo Portfolio PDF — coming soon`);
      });
    });

    curtainInner.querySelectorAll("[data-select-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-select-lang");
        closeCurtain();
        if (!nextLang || nextLang === currentLang) return;
        setSavedLang(nextLang);
        document.body.classList.add("is-page-leaving");
        setTimeout(() => {
          window.scrollTo(0, 0);
          window.location.href = window.location.pathname + window.location.search;
        }, 220);
      });
    });

    curtainInner.querySelectorAll("[data-close-curtain]").forEach((el) => {
      el.addEventListener("click", () => closeCurtain());
    });

    curtainInner.querySelectorAll("a[data-page-transition]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#")) return;
        e.preventDefault();
        closeCurtain();
        navigateWithTransition(href);
      });
    });

    const searchInput = curtainInner.querySelector("#projectSearchInput");
    const resultsWrap = curtainInner.querySelector("#searchResultsWrap");
    const closeSearchBtn = curtainInner.querySelector("#searchCloseBtn");

    if (searchInput && resultsWrap) {
      searchInput.addEventListener("input", () => {
        resultsWrap.innerHTML = renderSearchResults(searchInput.value);
        resultsWrap.querySelectorAll("[data-jump-section]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sec = btn.getAttribute("data-jump-section");
            const idx = Number(btn.getAttribute("data-jump-idx"));
            closeCurtain();
            jumpToStackItem(sec, idx);
          });
        });
      });

      requestAnimationFrame(() => searchInput.focus());
    }

    closeSearchBtn?.addEventListener("click", closeCurtain);

    curtainInner.querySelectorAll("[data-fav-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-fav-remove");
        if (!key) return;
        toggleFavorite(key);
        curtainInner.innerHTML = renderFavoritesMenu();
        bindCurtainActions();
      });
    });

    curtainInner.querySelector("#favClearBtn")?.addEventListener("click", () => {
      clearFavorites();
      curtainInner.innerHTML = renderFavoritesMenu();
      bindCurtainActions();
    });

    curtainInner.querySelector("[data-fav-telegram]")?.addEventListener("click", async () => {
      const items = getFavoriteItems();
      if (!items.length) return;
      try {
        await navigator.clipboard.writeText(buildFavoriteMessage(items));
        showToast("Style message copied for Telegram");
      } catch {
        // Opens Telegram directly
      }
    });
  }

  function openCurtain(menuType) {
    if (!curtain || !curtainInner) return;
    clearTimeout(closeTimer);
    closeMobileSheet();

    const wasAlreadyOpen = curtain.classList.contains("is-open");
    if (activeMenu === menuType && wasAlreadyOpen) return;
    activeMenu = menuType;

    if (menuType === "work") curtainInner.innerHTML = renderWorkMenu();
    else if (menuType === "motion") curtainInner.innerHTML = renderMotionMenu();
    else if (menuType === "portfolio") curtainInner.innerHTML = renderPortfolioMenu();
    else if (menuType === "store") curtainInner.innerHTML = renderStoreMenu();
    else if (menuType === "about") curtainInner.innerHTML = renderAboutMenu();
    else if (menuType === "lang") curtainInner.innerHTML = renderLangMenu();
    else if (menuType === "search") curtainInner.innerHTML = renderSearchMenu();
    else if (menuType === "favorites") curtainInner.innerHTML = renderFavoritesMenu();

    bindCurtainActions();

    if (wasAlreadyOpen) {
      curtainInner.classList.remove("is-swapping");
      void curtainInner.offsetWidth;
      curtainInner.classList.add("is-swapping");
    } else {
      curtainInner.classList.remove("is-swapping");
    }

    navTriggers.forEach((t) => t.classList.toggle("is-active", t.dataset.menu === menuType));
    searchToggle?.classList.toggle("is-active", menuType === "search");
    searchToggle?.setAttribute("aria-expanded", String(menuType === "search"));
    favToggle?.classList.toggle("is-active", menuType === "favorites");
    favToggle?.setAttribute("aria-expanded", String(menuType === "favorites"));
    langToggle?.classList.toggle("is-active", menuType === "lang");
    langToggle?.setAttribute("aria-expanded", String(menuType === "lang"));

    curtain.classList.add("is-open");
    curtain.setAttribute("aria-hidden", "false");
    topbar?.classList.add("is-curtain-open");
    setScrimVisible(true);
  }

  function scheduleClose() {
    if (activeMenu === "search") return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => closeCurtain(), 150);
  }

  navTriggers.forEach((trigger) => {
    const menuType = trigger.dataset.menu;
    trigger.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) openCurtain(menuType);
    });
    trigger.addEventListener("focus", () => {
      if (window.innerWidth > 768) openCurtain(menuType);
    });
    if (trigger.tagName === "BUTTON") {
      trigger.addEventListener("click", () => {
        if (activeMenu === menuType) closeCurtain();
        else openCurtain(menuType);
      });
    } else {
      trigger.addEventListener("click", () => closeCurtain());
    }
  });

  topbar?.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  topbar?.addEventListener("mouseleave", scheduleClose);
  scrim?.addEventListener("click", closeCurtain);

  searchToggle?.addEventListener("click", () => {
    if (activeMenu === "search") closeCurtain();
    else openCurtain("search");
  });

  favToggle?.addEventListener("mouseenter", () => {
    if (window.innerWidth > 768 && !document.body.classList.contains("favorites-page")) {
      openCurtain("favorites");
    }
  });

  favToggle?.addEventListener("click", () => {
    closeCurtain();
  });

  langToggle?.addEventListener("mouseenter", () => {
    if (window.innerWidth > 768) openCurtain("lang");
  });

  langToggle?.addEventListener("click", () => {
    if (activeMenu === "lang") closeCurtain();
    else openCurtain("lang");
  });

  // Keyboard shortcuts: Escape closes curtain/mobile sheet; Cmd/Ctrl+K opens search
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeMenu) closeCurtain();
      if (mobileSheet?.classList.contains("is-open")) closeMobileSheet();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (activeMenu === "search") closeCurtain();
      else openCurtain("search");
    }
  });

  // Mobile 2-line Apple-style Menu Sheet
  function openMobileSheet() {
    if (!mobileSheet || !menuToggle) return;
    closeCurtain();
    mobileSheet.classList.add("is-open");
    mobileSheet.setAttribute("aria-hidden", "false");
    menuToggle.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    topbar?.classList.add("is-mobile-open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileSheet() {
    if (!mobileSheet || !menuToggle) return;
    mobileSheet.classList.remove("is-open");
    mobileSheet.setAttribute("aria-hidden", "true");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    topbar?.classList.remove("is-mobile-open");
    document.body.style.overflow = "";
  }

  menuToggle?.addEventListener("click", () => {
    if (mobileSheet?.classList.contains("is-open")) closeMobileSheet();
    else openMobileSheet();
  });

  // Populate Mobile Sublists (Brand Identity, Logo Motion, Logo Portfolio)
  if (mobileWorkList) {
    mobileWorkList.innerHTML = PROJECTS.map(
      (p, idx) => `
      <button type="button" class="mobile-sub-btn" data-mobile-jump="work" data-jump-idx="${idx}">
        <span class="mobile-sub-thumb" style="--thumb-bg:${escapeHtml(p.bg || "#163300")}">
          <img src="${escapeHtml(p.media)}" alt="${escapeHtml(p.client)}" loading="lazy" />
        </span>
        <span>${escapeHtml(p.client)}</span>
      </button>
    `
    ).join("");
  }

  if (mobileMotionList) {
    mobileMotionList.innerHTML = MOTION_PROJECTS.map(
      (p, idx) => `
      <button type="button" class="mobile-sub-btn" data-mobile-jump="motion" data-jump-idx="${idx}">
        <span>${escapeHtml(p.client)}</span>
      </button>
    `
    ).join("");
  }

  if (mobilePortfolioList) {
    mobilePortfolioList.innerHTML = portfolioYears
      .map((item) => {
        const shortYear = (item.year.match(/(\d{2})\s*$/) || ["", item.year])[1];
        if (item.pdfUrl) {
          return `
            <a class="mobile-sub-btn" href="${escapeHtml(item.pdfUrl)}" target="_blank" rel="noopener noreferrer" data-close-mobile>
              <span>Logo Portfolio</span>
              <span class="curtain-text-year">${escapeHtml(shortYear)}</span>
            </a>
          `;
        }
        return `
          <button type="button" class="mobile-sub-btn" data-pending-year="${escapeHtml(item.year)}">
            <span>Logo Portfolio</span>
            <span class="curtain-text-year">${escapeHtml(shortYear)}</span>
          </button>
        `;
      })
      .join("");
  }

  mobileSheet?.querySelectorAll(".mobile-accordion").forEach((acc) => {
    const btn = acc.querySelector(".mobile-nav-item");
    const list = acc.querySelector(".mobile-sublist");
    btn?.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      acc.classList.toggle("is-expanded", !expanded);
      if (list) list.hidden = expanded;
    });
  });

  mobileSheet?.querySelectorAll("[data-mobile-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = btn.getAttribute("data-mobile-jump");
      const idx = Number(btn.getAttribute("data-jump-idx"));
      closeMobileSheet();
      jumpToStackItem(sec, idx);
    });
  });

  mobileSheet?.querySelectorAll("[data-pending-year]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const yr = btn.getAttribute("data-pending-year");
      showToast(`${yr} Logo Portfolio PDF — coming soon`);
    });
  });

  mobileSheet?.querySelectorAll("[data-close-mobile]").forEach((el) => {
    el.addEventListener("click", closeMobileSheet);
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 768 && mobileSheet?.classList.contains("is-open")) {
        closeMobileSheet();
      }
    },
    { passive: true }
  );
}

/* ================================
   3. Brand Guideline Modal & Color Hunt Palette
   ================================ */
const guidelineModal = document.getElementById("guidelineModal");
const PALETTE_LIKES_KEY = "onegrain_palette_likes";

function getLikedPalettes() {
  try {
    const raw = localStorage.getItem(PALETTE_LIKES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toggleLikedPalette(projectId) {
  const likes = getLikedPalettes();
  const idx = likes.indexOf(projectId);
  let liked = false;
  if (idx === -1) {
    likes.push(projectId);
    liked = true;
  } else {
    likes.splice(idx, 1);
  }
  try {
    localStorage.setItem(PALETTE_LIKES_KEY, JSON.stringify(likes));
  } catch {
    // ignore storage errors
  }
  return liked;
}

function hexToRgbString(hex = "#000000") {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return "";
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

function downloadPalettePng(project) {
  const colors = project.guideline?.colors || [];
  if (!colors.length) return;

  const W = 1080;
  const H = 1240;
  const pad = 64;
  const stackW = W - pad * 2;
  const stackH = 880;
  const radius = 36;
  const weights = [2.4, 1.6, 1.15, 0.85, 0.78, 0.72];

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // White card canvas
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Rounded clip for stacked Color Hunt bands
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pad + radius, pad);
  ctx.lineTo(pad + stackW - radius, pad);
  ctx.quadraticCurveTo(pad + stackW, pad, pad + stackW, pad + radius);
  ctx.lineTo(pad + stackW, pad + stackH - radius);
  ctx.quadraticCurveTo(pad + stackW, pad + stackH, pad + stackW - radius, pad + stackH);
  ctx.lineTo(pad + radius, pad + stackH);
  ctx.quadraticCurveTo(pad, pad + stackH, pad, pad + stackH - radius);
  ctx.lineTo(pad, pad + radius);
  ctx.quadraticCurveTo(pad, pad, pad + radius, pad);
  ctx.closePath();
  ctx.clip();

  const usedWeights = colors.map((_, i) => weights[i] || 0.72);
  const totalWeight = usedWeights.reduce((a, b) => a + b, 0);
  let y = pad;

  colors.forEach((c, i) => {
    const h = i === colors.length - 1 ? pad + stackH - y : (usedWeights[i] / totalWeight) * stackH;
    ctx.fillStyle = c.hex;
    ctx.fillRect(pad, y, stackW, h + 1);

    // Subtle dark pill with HEX in bottom-left of each band
    const label = c.hex.toUpperCase();
    ctx.font = "600 28px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    const textW = ctx.measureText(label).width;
    const pillW = textW + 34;
    const pillH = 48;
    const pillX = pad + 26;
    const pillY = y + h - pillH - 18;

    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(pillX, pillY, pillW, pillH, 12) : ctx.rect(pillX, pillY, pillW, pillH);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";
    ctx.fillText(label, pillX + 17, pillY + pillH / 2 + 1);

    y += h;
  });
  ctx.restore();

  // Footer meta (Brand Name + One Grain)
  ctx.fillStyle = "#163300";
  ctx.font = "700 42px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(project.client, pad, pad + stackH + 46);

  ctx.fillStyle = "rgba(22, 51, 0, 0.55)";
  ctx.font = "500 26px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
  ctx.fillText("Color Palette · theonegrain.com", pad, pad + stackH + 104);

  const link = document.createElement("a");
  link.download = `${project.id}-palette.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded ${project.id}-palette.png`);
}

function buildColorHuntPaletteHtml(project) {
  const colors = project.guideline?.colors || [];
  if (!colors.length) return "";
  const weights = [2.4, 1.6, 1.15, 0.85, 0.78, 0.72];
  const isLiked = getLikedPalettes().includes(project.id);

  const bandsHtml = colors
    .map(
      (c, i) => `
      <button type="button" class="ch-color-band" style="background:${escapeHtml(c.hex)};flex:${weights[i] || 0.72}" data-copy-hex="${escapeHtml(c.hex)}" title="Copy ${escapeHtml(c.hex)}">
        <span class="ch-hex-tag">${escapeHtml(c.hex.toUpperCase())}</span>
      </button>
    `
    )
    .join("");

  const dotsHtml = colors
    .map((c) => {
      const rgb = hexToRgbString(c.hex);
      return `
        <div class="ch-dot-col">
          <button type="button" class="ch-dot-circle" style="background:${escapeHtml(c.hex)}" data-copy-hex="${escapeHtml(c.hex)}" title="Copy ${escapeHtml(c.hex)}" aria-label="Copy ${escapeHtml(c.name)} ${escapeHtml(c.hex)}"></button>
          <button type="button" class="ch-dot-hex" data-copy-hex="${escapeHtml(c.hex)}">${escapeHtml(c.hex.toUpperCase())}</button>
          ${rgb ? `<button type="button" class="ch-dot-rgb" data-copy-hex="${escapeHtml(rgb)}">${escapeHtml(rgb)}</button>` : ""}
        </div>
      `;
    })
    .join("");

  return `
    <div class="ch-palette-card">
      <div class="ch-palette-stack">${bandsHtml}</div>
      <div class="ch-palette-actions">
        <button type="button" class="ch-action-btn ch-like-btn${isLiked ? " is-liked" : ""}" data-palette-like="${escapeHtml(project.id)}" aria-pressed="${String(isLiked)}">
          ${HEART_SVG}
          <span>${isLiked ? "Liked" : "Like"}</span>
        </button>
        <button type="button" class="ch-action-btn ch-download-btn" data-palette-download="${escapeHtml(project.id)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Image</span>
        </button>
      </div>
      <div class="ch-palette-dots">${dotsHtml}</div>
    </div>
  `;
}

function bindColorHuntPalette(container, project) {
  if (!container) return;

  container.querySelectorAll("[data-copy-hex]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy-hex");
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
      } catch {
        // fallback toast still displays value
      }
      const tag = btn.querySelector(".ch-hex-tag");
      if (tag) {
        const orig = tag.textContent;
        tag.textContent = "Copied!";
        setTimeout(() => {
          tag.textContent = orig;
        }, 1000);
      }
      showToast(`Copied ${val}`);
    });
  });

  container.querySelector("[data-palette-like]")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const liked = toggleLikedPalette(project.id);
    btn.classList.toggle("is-liked", liked);
    btn.setAttribute("aria-pressed", String(liked));
    const label = btn.querySelector("span");
    if (label) label.textContent = liked ? "Liked" : "Like";
    showToast(liked ? `Liked ${project.client} palette` : "Removed palette like");
  });

  container.querySelector("[data-palette-download]")?.addEventListener("click", () => {
    downloadPalettePng(project);
  });
}

function closeGuideline(updateHash = true) {
  if (!guidelineModal || guidelineModal.hidden) return;
  guidelineModal.classList.remove("is-open");
  document.body.style.overflow = "";
  if (updateHash && window.location.hash.startsWith("#guideline/")) {
    history.replaceState(null, "", "#work");
  }
  setTimeout(() => {
    if (!guidelineModal.classList.contains("is-open")) {
      guidelineModal.hidden = true;
    }
  }, 320);
}

function openGuideline(projectId, updateHash = true) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  if (idx === -1 || !guidelineModal) return;

  const p = PROJECTS[idx];
  if (p.guidelinePending) {
    showToast(`${p.client} — Brand Guideline coming soon`);
    return;
  }
  const g = p.guideline || {};

  const paletteHtml = buildColorHuntPaletteHtml(p);
  const colors = g.colors || [];
  const isFav = getFavoriteKeys().includes(`work:${p.id}`);

  const bfSwatchesHtml = colors
    .map((c) => {
      const rgb = hexToRgbString(c.hex);
      return `
        <button type="button" class="bf-swatch-card" data-copy-hex="${escapeHtml(c.hex)}" title="Copy ${escapeHtml(c.hex)}">
          <span class="bf-swatch-fill" style="background:${escapeHtml(c.hex)}"></span>
          <span class="bf-swatch-meta">
            <span class="bf-swatch-name">${escapeHtml(c.name)}</span>
            <span class="bf-swatch-hex">${escapeHtml(c.hex.toUpperCase())}</span>
            ${rgb ? `<span class="bf-swatch-rgb">${escapeHtml(rgb)}</span>` : ""}
          </span>
        </button>
      `;
    })
    .join("");

  const appsHtml = (g.applications || [])
    .map((app) => `<span class="bf-app-pill">${escapeHtml(app)}</span>`)
    .join("");

  guidelineModal.innerHTML = `
    <div class="guideline-sheet bf-sheet">
      <div class="guideline-topbar bf-topbar">
        <div class="guideline-topbar-actions">
          <button type="button" class="guideline-close-btn bf-close-btn" id="closeGuidelineBtn" aria-label="Close guideline">✕</button>
        </div>
      </div>

      <div class="bf-banner" style="--bf-bg:${escapeHtml(p.bg || "#163300")}"></div>

      <div class="bf-header">
        <div class="bf-avatar" style="--bf-bg:${escapeHtml(p.bg || "#000000")}">
          <img src="${escapeHtml(p.avatar || `./assets/avatars/${p.id}.png?v=2`)}" alt="${escapeHtml(p.client)} logo" />
        </div>

        <div class="bf-header-row">
          <div class="bf-header-info">
            <div class="bf-title-line">
              <h2 class="bf-title" id="guidelineTitle">${escapeHtml(p.client)}</h2>
              <span class="bf-year-badge">${escapeHtml(p.year || "2026")}</span>
            </div>
            <p class="bf-scope">${escapeHtml(p.logoType || p.scope)}</p>
            <p class="bf-summary">${escapeHtml(g.summary || p.description)}</p>
          </div>

          <div class="bf-header-actions">
            <button type="button" class="bf-action-pill bf-fav-pill${isFav ? " is-favorited" : ""}" id="bfFavBtn" data-fav-key="work:${escapeHtml(p.id)}" aria-pressed="${String(isFav)}">
              ${HEART_SVG}
              <span>${isFav ? "Saved" : "Save"}</span>
            </button>
            ${g.pdfUrl ? `
              <a class="bf-action-pill bf-action-pill--primary" href="${escapeHtml(g.pdfUrl)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(t("openPdfBtn"))}
              </a>
            ` : ""}
          </div>
        </div>

        <nav class="bf-tabs" aria-label="Brand kit sections">
          <button type="button" class="bf-tab is-active" data-bf-target="bf-logos">Logos</button>
          ${colors.length ? `<button type="button" class="bf-tab" data-bf-target="bf-colors">Colors</button>` : ""}
          ${g.typography ? `<button type="button" class="bf-tab" data-bf-target="bf-fonts">Fonts</button>` : ""}
          ${appsHtml ? `<button type="button" class="bf-tab" data-bf-target="bf-apps">Applications</button>` : ""}
        </nav>
      </div>

      <div class="bf-sections">
        <section class="bf-section" id="bf-logos">
          <div class="bf-section-head">
            <h3 class="bf-section-title">Logos</h3>
            <span class="bf-section-count">${escapeHtml(p.logoType || p.scope)}</span>
          </div>
          <div class="bf-logos-grid">
            <div class="bf-logo-tile bf-logo-tile--main" style="--bf-bg:${escapeHtml(p.bg || "#f5f5f7")}">
              <img src="${escapeHtml(p.media)}" alt="${escapeHtml(p.client)} brand visual" />
            </div>
            <div class="bf-spec-card">
              <p class="bf-spec-eyebrow">${escapeHtml(t("clearSpaceLabel"))}</p>
              <p class="bf-spec-text">${escapeHtml(g.clearSpace || p.description)}</p>
              <div class="bf-spec-meta">
                <span class="bf-meta-chip">${escapeHtml(p.scope)}</span>
                <span class="bf-meta-chip">One Grain · ${escapeHtml(p.year || "2026")}</span>
              </div>
            </div>
          </div>
        </section>

        ${colors.length ? `
          <section class="bf-section" id="bf-colors">
            <div class="bf-section-head">
              <h3 class="bf-section-title">${escapeHtml(t("colorPaletteLabel"))}</h3>
              <span class="bf-section-count">${colors.length} colors</span>
            </div>
            <div class="bf-colors-layout">
              <div class="bf-colors-hunt">${paletteHtml}</div>
              <div class="bf-swatches-grid">${bfSwatchesHtml}</div>
            </div>
          </section>
        ` : ""}

        ${g.typography ? `
          <section class="bf-section" id="bf-fonts">
            <div class="bf-section-head">
              <h3 class="bf-section-title">${escapeHtml(t("typographyLabel"))}</h3>
            </div>
            <div class="bf-font-card">
              <div class="bf-font-specimen" aria-hidden="true">Aa</div>
              <div class="bf-font-info">
                <p class="bf-font-desc">${escapeHtml(g.typography)}</p>
                <p class="bf-font-sample">Aa Bb Cc Dd Ee Ff Gg · 0123456789</p>
              </div>
            </div>
          </section>
        ` : ""}

        ${appsHtml ? `
          <section class="bf-section" id="bf-apps">
            <div class="bf-section-head">
              <h3 class="bf-section-title">${escapeHtml(t("applicationsLabel"))}</h3>
            </div>
            <div class="bf-apps-wrap">${appsHtml}</div>
          </section>
        ` : ""}
      </div>
    </div>
  `;

  guidelineModal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      guidelineModal.classList.add("is-open");
    });
  });

  if (updateHash) {
    history.replaceState(null, "", `#guideline/${p.id}`);
  }

  guidelineModal.querySelector("#closeGuidelineBtn")?.addEventListener("click", () => closeGuideline());
  bindColorHuntPalette(guidelineModal, p);

  // Wire Save Style button inside Brandfetch header
  guidelineModal.querySelector("#bfFavBtn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const added = toggleFavorite(`work:${p.id}`);
    btn.classList.toggle("is-favorited", added);
    btn.setAttribute("aria-pressed", String(added));
    const span = btn.querySelector("span");
    if (span) span.textContent = added ? "Saved" : "Save";
  });

  // Wire Brandfetch section tabs smooth scrolling inside the modal sheet
  const sheet = guidelineModal.querySelector(".bf-sheet");
  const tabs = Array.from(guidelineModal.querySelectorAll(".bf-tab"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-bf-target");
      const targetEl = targetId ? guidelineModal.querySelector(`#${targetId}`) : null;
      tabs.forEach((tb) => tb.classList.toggle("is-active", tb === tab));
      if (targetEl && sheet) {
        const top = targetEl.offsetTop - 24;
        sheet.scrollTo({ top, behavior: "smooth" });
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

  const DESKTOP_SHIFT = 76; // (256 - 104) / 2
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
          jumpToStackItem("work", idx);
        } else {
          setActive(idx);
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      } else {
        jumpToStackItem("work", idx);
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
        <video src="${escapeHtml(src)}" loop muted playsinline preload="metadata"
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
            <span>${escapeHtml(project.logoType || project.scope)}</span>
          </div>
          <h3 class="stack-card-headline">${escapeHtml(project.client)}</h3>
          <p class="stack-card-subtitle">${escapeHtml(project.title)}</p>
        </div>

        <div class="stack-card-details">
          <p class="stack-card-desc">${escapeHtml(project.description)}</p>
          <div class="stack-card-actions">
            ${guidelineControl}
            <button type="button" class="card-fav-btn" data-fav-key="work:${escapeHtml(project.id)}" aria-label="Save ${escapeHtml(project.client)} style" aria-pressed="false" title="Save style">
              ${HEART_SVG}
            </button>
          </div>
        </div>
      </div>

      <div class="stack-card-visual${project.landscape ? " stack-card-visual--landscape" : ""}">
        ${buildVisualContent(project)}
      </div>

      ${idx < count - 1 ? `<div class="stack-card-progress" aria-hidden="true"><span class="stack-card-progress-fill"></span></div>` : ""}
    `;

    deck.appendChild(card);
    return card;
  });

  deck.querySelectorAll("[data-guideline-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGuideline(btn.getAttribute("data-guideline-id"));
    });
  });

  deck.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-fav-key");
      if (key) toggleFavorite(key);
    });
  });

  wireAudioButtons(deck);

  let cardGap = 24;
  let cardHeight = 560;
  let step = 584;
  let travel = 1;
  let stickyTop = 100;
  let trackDocTop = 0;
  const lastOffsets = new Array(count).fill(-1);

  function measure() {
    cardGap = window.innerWidth <= 768 ? 16 : 24;
    cardHeight = stickyEl.offsetHeight || 560;
    step = cardHeight + cardGap;
    travel = Math.max(1, (count - 1) * step);
    track.style.height = `${cardHeight + travel}px`;
    stickyTop = parseFloat(getComputedStyle(stickyEl).top) || 100;
    trackDocTop = track.getBoundingClientRect().top + window.scrollY;
    lastOffsets.fill(-1);
  }

  function update(scrollY = window.scrollY) {
    const rectTop = trackDocTop - scrollY;
    const rawProgress = Math.min(1, Math.max(0, (stickyTop - rectTop) / travel));
    const progressIndex = rawProgress * (count - 1);

    for (let i = 0; i < count; i++) {
      if (i === 0) {
        if (lastOffsets[0] !== 0) {
          cardEls[0].style.transform = "translate3d(0, 0, 0)";
          lastOffsets[0] = 0;
        }
        continue;
      }
      const offset = Math.max(0, i - progressIndex) * step;
      if (Math.abs(offset - lastOffsets[i]) < 0.25) continue;
      lastOffsets[i] = offset;
      cardEls[i].style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
  }

  let smoothRaf = null;
  let isProgrammaticScroll = false;
  function cancelSmoothScroll() {
    if (smoothRaf) {
      cancelAnimationFrame(smoothRaf);
      smoothRaf = null;
    }
    isProgrammaticScroll = false;
  }

  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((evt) => {
    window.addEventListener(evt, cancelSmoothScroll, { passive: true });
  });

  function scrollToIndex(idx, duration = 1350) {
    if (travel <= 1) measure();
    cancelSmoothScroll();
    const clampedIdx = Math.max(0, Math.min(count - 1, idx));
    const targetProgress = count > 1 ? clampedIdx / (count - 1) : 0;
    const targetY = Math.max(0, trackDocTop - stickyTop + targetProgress * travel);

    const startY = window.scrollY;
    const delta = targetY - startY;
    if (Math.abs(delta) < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: targetY, left: 0, behavior: "instant" });
      update(targetY);
      return;
    }

    isProgrammaticScroll = true;
    const startTime = performance.now();
    function stepAnim(now) {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);
      // Velvety Apple quintic ease-in-out curve (ultra-soft takeoff & landing)
      const eased = p < 0.5 ? 16 * p * p * p * p * p : 1 - Math.pow(-2 * p + 2, 5) / 2;
      const nextY = startY + delta * eased;
      window.scrollTo({ top: nextY, left: 0, behavior: "instant" });
      update(nextY);
      if (p < 1) {
        smoothRaf = requestAnimationFrame(stepAnim);
      } else {
        smoothRaf = null;
        isProgrammaticScroll = false;
      }
    }
    smoothRaf = requestAnimationFrame(stepAnim);
  }

  function isAutoScrolling() {
    return isProgrammaticScroll;
  }

  function getState(scrollY = window.scrollY) {
    const rectTop = trackDocTop - scrollY;
    const isInTrack = rectTop <= stickyTop + 40 && rectTop + travel >= stickyTop - 40;
    const rawProgress = Math.min(1, Math.max(0, (stickyTop - rectTop) / travel));
    const currentIndex = Math.round(rawProgress * (count - 1));
    return { isInTrack, currentIndex, count };
  }

  function setProgressCard(activeIdx) {
    cardEls.forEach((card, i) => {
      const bar = card.querySelector(".stack-card-progress");
      if (!bar) return;
      bar.classList.remove("is-running");
      if (i === activeIdx) {
        void bar.offsetWidth; // restart 5s story fill smoothly
        bar.classList.add("is-running");
      }
    });
  }

  return { measure, update, scrollToIndex, getState, setProgressCard, isAutoScrolling };
}

function initVideoVisibilityPlayback() {
  const videos = Array.from(document.querySelectorAll(".video-wrap video"));
  if (!videos.length) return;

  // Ensure all Logo Motion videos start paused until user scrolls into the Logo Motion section
  videos.forEach((v) => {
    v.pause();
  });

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      });
    },
    { rootMargin: "0px", threshold: 0.15 }
  );

  videos.forEach((v) => observer.observe(v));
}

function initWorkIdleAutoAdvance() {
  if (!workStackSection?.getState) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  let idleTimer = null;
  let settleTimer = null;

  function isOverlayOpen() {
    const modal = document.getElementById("guidelineModal");
    const curtain = document.getElementById("navCurtain");
    const mobileSheet = document.getElementById("mobileSheet");
    return (
      (modal && !modal.hidden) ||
      curtain?.classList.contains("is-open") ||
      mobileSheet?.classList.contains("is-open")
    );
  }

  function startCountdown() {
    clearTimeout(idleTimer);
    if (document.hidden || isOverlayOpen()) {
      workStackSection.setProgressCard(-1);
      return;
    }

    const { isInTrack, currentIndex, count } = workStackSection.getState(window.scrollY);
    if (!isInTrack || currentIndex >= count - 1) {
      workStackSection.setProgressCard(-1);
      return;
    }

    workStackSection.setProgressCard(currentIndex);
    idleTimer = setTimeout(() => {
      if (document.hidden || isOverlayOpen()) return;
      const st = workStackSection.getState(window.scrollY);
      if (st.isInTrack && st.currentIndex < st.count - 1) {
        workStackSection.setProgressCard(-1);
        workStackSection.scrollToIndex(st.currentIndex + 1, 1350);
        setTimeout(startCountdown, 1450);
      }
    }, 5000);
  }

  function onUserActivity() {
    if (workStackSection.isAutoScrolling?.()) return;
    clearTimeout(idleTimer);
    clearTimeout(settleTimer);
    workStackSection.setProgressCard(-1);
    settleTimer = setTimeout(startCountdown, 260);
  }

  ["scroll", "wheel", "touchstart", "pointerdown", "keydown"].forEach((evt) => {
    window.addEventListener(evt, onUserActivity, { passive: true });
  });

  setTimeout(startCountdown, 400);
}

function initMotionGallery() {
  const gallery = document.getElementById("motionGallery");
  const dotsWrap = document.getElementById("motionDots");
  const prevBtn = document.getElementById("motionPrev");
  const nextBtn = document.getElementById("motionNext");
  const motionSection = document.getElementById("motion");
  if (!gallery || !MOTION_PROJECTS.length) return null;

  const slides = MOTION_PROJECTS.map((project, idx) => {
    const slide = document.createElement("article");
    slide.className = `motion-slide${project.landscape ? "" : " motion-slide--reel"}`;
    slide.dataset.motionIndex = String(idx);
    slide.style.setProperty("--slide-bg", project.bg || "#0d0d12");

    slide.innerHTML = `
      <div class="motion-slide-stage">
        ${buildVisualContent(project)}
      </div>
      <div class="motion-slide-body">
        <div class="motion-slide-head">
          <div class="motion-slide-meta">
            <span>${escapeHtml(project.scope)}</span>
            <span>· ${escapeHtml(project.year)}</span>
          </div>
          <button type="button" class="card-fav-btn card-fav-btn--motion" data-fav-key="motion:${idx}" aria-label="Save ${escapeHtml(project.client)} style" aria-pressed="false" title="Save style">
            ${HEART_SVG}
          </button>
        </div>
        <h3 class="motion-slide-title">${escapeHtml(project.client)}</h3>
        <p class="motion-slide-desc">${escapeHtml(project.description)}</p>
      </div>
    `;
    gallery.appendChild(slide);
    return slide;
  });

  gallery.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-fav-key");
      if (key) toggleFavorite(key);
    });
  });

  wireAudioButtons(gallery);

  const dots = [];
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `motion-dot${idx === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Show ${MOTION_PROJECTS[idx].client}`);
      dot.addEventListener("click", () => scrollToSlide(idx, false));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }

  let activeIdx = 0;

  function syncActiveUI(idx) {
    activeIdx = Math.max(0, Math.min(slides.length - 1, idx));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
    if (prevBtn) prevBtn.disabled = activeIdx === 0;
    if (nextBtn) nextBtn.disabled = activeIdx === slides.length - 1;
  }

  function scrollToSlide(idx, scrollPage = true) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    if (scrollPage && motionSection) {
      motionSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const targetSlide = slides[clamped];
    if (targetSlide) {
      const leftOffset = targetSlide.offsetLeft - gallery.offsetLeft;
      const padStart = parseFloat(getComputedStyle(gallery).paddingInlineStart) || 32;
      gallery.scrollTo({ left: Math.max(0, leftOffset - padStart), behavior: "smooth" });
    }
    syncActiveUI(clamped);
  }

  prevBtn?.addEventListener("click", () => scrollToSlide(activeIdx - 1, false));
  nextBtn?.addEventListener("click", () => scrollToSlide(activeIdx + 1, false));

  let scrollTimer = null;
  gallery.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const galleryRect = gallery.getBoundingClientRect();
        let bestIdx = 0;
        let bestDist = Infinity;
        slides.forEach((slide, i) => {
          const dist = Math.abs(slide.getBoundingClientRect().left - galleryRect.left);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        syncActiveUI(bestIdx);
      }, 60);
    },
    { passive: true }
  );

  syncActiveUI(0);
  return {
    measure() {},
    update() {},
    scrollToIndex: (idx) => scrollToSlide(idx, true),
  };
}

function initWorkAppleGallery() {
  const track = document.getElementById("workAppleTrack");
  const prevBtn = document.getElementById("workPrev");
  const nextBtn = document.getElementById("workNext");
  const workSection = document.getElementById("work");
  if (!track || !PROJECTS.length) return null;

  const plusSvg = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="10" y1="4" x2="10" y2="16"/><line x1="4" y1="10" x2="16" y2="10"/></svg>`;

  const cards = PROJECTS.map((project, idx) => {
    const card = document.createElement("article");
    card.className = "work-apple-card";
    card.dataset.workIndex = String(idx);

    card.innerHTML = `
      <div class="work-apple-copy">
        <p class="work-apple-topic">${escapeHtml(project.logoType || project.scope)}</p>
        <h3 class="work-apple-title">${escapeHtml(project.client)}</h3>
        <p class="work-apple-desc">${escapeHtml(project.title)}</p>
      </div>

      <button type="button" class="card-fav-btn work-apple-fav" data-fav-key="work:${escapeHtml(project.id)}" aria-label="Save ${escapeHtml(project.client)} style" aria-pressed="false" title="Save style">
        ${HEART_SVG}
      </button>

      <div class="work-apple-media" style="--apple-card-bg:${escapeHtml(project.bg || "#f5f5f7")}">
        <img src="${escapeHtml(project.media)}" alt="${escapeHtml(project.client)} — ${escapeHtml(project.title)}" loading="eager" decoding="async" />
        <button type="button" class="work-apple-plus" data-guideline-id="${escapeHtml(project.id)}" aria-label="${escapeHtml(project.client)} Brand Guideline" title="Brand Guideline">
          ${plusSvg}
        </button>
      </div>
    `;

    track.appendChild(card);
    return card;
  });

  track.querySelectorAll("[data-guideline-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGuideline(btn.getAttribute("data-guideline-id"));
    });
  });

  track.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-fav-key");
      if (key) toggleFavorite(key);
    });
  });

  function syncPaddles() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
  }

  function stepBy(dir) {
    const cardW = cards[0]?.offsetWidth || 372;
    const gap = window.innerWidth <= 768 ? 14 : 20;
    track.scrollBy({ left: dir * (cardW + gap), behavior: "smooth" });
  }

  prevBtn?.addEventListener("click", () => stepBy(-1));
  nextBtn?.addEventListener("click", () => stepBy(1));
  track.addEventListener("scroll", syncPaddles, { passive: true });
  window.addEventListener("resize", syncPaddles, { passive: true });
  syncPaddles();

  function scrollToIndex(idx) {
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const card = cards[clamped];
    if (!card) return;
    workSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 32;
      track.scrollTo({ left: Math.max(0, card.offsetLeft - padLeft), behavior: "smooth" });
    }, 120);
  }

  return { measure: syncPaddles, update() {}, scrollToIndex };
}

function initAllStackSections() {
  const topbar = document.getElementById("topbar");

  workStackSection = initWorkAppleGallery();
  motionStackSection = initMotionGallery();

  const sections = [workStackSection].filter(Boolean);
  let lastScrolledState = false;
  let lastViewportWidth = window.innerWidth;

  function updateAll() {
    const sy = window.scrollY;
    const isScrolled = sy > 24;
    if (isScrolled !== lastScrolledState) {
      lastScrolledState = isScrolled;
      topbar?.classList.toggle("is-scrolled", isScrolled);
    }
    for (let i = 0; i < sections.length; i++) {
      sections[i].update(sy);
    }
  }

  function measureAll() {
    for (let i = 0; i < sections.length; i++) {
      sections[i].measure();
    }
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
  initVideoVisibilityPlayback();
  initWorkIdleAutoAdvance();

  window.addEventListener("load", measureAll, { once: true });
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      // Ignore mobile browser URL-bar vertical resize jitters during scrolling
      if (window.innerWidth !== lastViewportWidth) {
        lastViewportWidth = window.innerWidth;
        measureAll();
      }
    },
    { passive: true }
  );

  // Support cross-page deep jumps like index.html#project=work:4
  const projectMatch = window.location.hash.match(/^#project=(work|motion):(\d+)$/);
  if (projectMatch) {
    const [, sec, idxStr] = projectMatch;
    setTimeout(() => jumpToStackItem(sec, Number(idxStr)), 160);
  }
}

function initSloganBar() {
  const textEl = document.getElementById("sloganText");
  const prevBtn = document.getElementById("sloganPrev");
  const nextBtn = document.getElementById("sloganNext");
  if (!textEl) return;

  const getPhrases = () => TRANSLATIONS[currentLang]?.taglines || TRANSLATIONS.en.taglines;
  let index = 0;
  let timer = null;

  textEl.textContent = getPhrases()[0];

  function showIndex(nextIdx) {
    const phrases = getPhrases();
    index = ((nextIdx % phrases.length) + phrases.length) % phrases.length;
    textEl.classList.add("is-switching");
    setTimeout(() => {
      textEl.textContent = phrases[index];
      textEl.classList.remove("is-switching");
    }, 240);
  }

  function startAuto() {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => showIndex(index + 1), 4000);
  }

  prevBtn?.addEventListener("click", () => {
    showIndex(index - 1);
    startAuto();
  });

  nextBtn?.addEventListener("click", () => {
    showIndex(index + 1);
    startAuto();
  });

  startAuto();
}

function initHeroCarousel() {
  const track = document.getElementById("heroCarouselTrack");
  const dotsWrap = document.getElementById("heroDots");
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  if (!track || !HERO_SLIDES.length) return;

  const slides = HERO_SLIDES.map((slide, idx) => {
    const el = document.createElement("div");
    el.className = "hero-carousel-slide";
    el.style.setProperty("--slide-bg", slide.bg || "#163300");
    el.innerHTML = `<img src="${escapeHtml(slide.media)}" alt="${escapeHtml(slide.alt || `Slide ${idx + 1}`)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />`;
    track.appendChild(el);
    return el;
  });

  const dots = [];
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-pill-dot${idx === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => goTo(idx));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }

  let activeIdx = 0;

  function syncDots(idx) {
    activeIdx = idx;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
  }

  function goTo(idx) {
    const target = ((idx % slides.length) + slides.length) % slides.length;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    syncDots(target);
  }

  prevBtn?.addEventListener("click", () => goTo(activeIdx - 1));
  nextBtn?.addEventListener("click", () => goTo(activeIdx + 1));

  let scrollTimer = null;
  track.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        syncDots(Math.max(0, Math.min(slides.length - 1, idx)));
      }, 60);
    },
    { passive: true }
  );

  // First scroll gesture dismisses ONLY the white headline & dark veil (page stays still);
  // subsequent scrolls scroll the website normally.
  const heroSection = document.getElementById("heroCarousel");
  if (heroSection) {
    let isRevealed = window.scrollY > 10;
    let isAnimatingReveal = false;
    let touchStartY = 0;

    function onBlockingTouchMove(e) {
      if (!e.touches.length) return;
      const dy = touchStartY - e.touches[0].clientY;
      if (!isRevealed && window.scrollY <= 4 && dy > 10) {
        e.preventDefault();
        revealHero();
      } else if (isAnimatingReveal && dy > 0) {
        e.preventDefault();
      }
    }

    function attachTouchRevealLock() {
      window.addEventListener("touchmove", onBlockingTouchMove, { passive: false });
    }

    function detachTouchRevealLock() {
      window.removeEventListener("touchmove", onBlockingTouchMove, { passive: false });
    }

    if (isRevealed) {
      heroSection.classList.add("is-revealed");
    } else {
      attachTouchRevealLock();
    }

    function revealHero() {
      if (isRevealed) return;
      isRevealed = true;
      isAnimatingReveal = true;
      heroSection.classList.add("is-revealed");
      setTimeout(() => {
        isAnimatingReveal = false;
        // Remove non-passive touchmove listener so mobile scrolling runs at native 120Hz GPU speed
        detachTouchRevealLock();
      }, 520);
    }

    function restoreHero() {
      if (!isRevealed || isAnimatingReveal) return;
      isRevealed = false;
      isAnimatingReveal = true;
      heroSection.classList.remove("is-revealed");
      attachTouchRevealLock();
      setTimeout(() => {
        isAnimatingReveal = false;
      }, 520);
    }

    // Clicking hero slide arrows/dots also cleanly unveils the images
    prevBtn?.addEventListener("click", revealHero);
    nextBtn?.addEventListener("click", revealHero);
    dots.forEach((d) => d.addEventListener("click", revealHero));

    window.addEventListener(
      "wheel",
      (e) => {
        if (!isRevealed && window.scrollY <= 4 && e.deltaY > 0) {
          e.preventDefault();
          revealHero();
        } else if (isRevealed && window.scrollY <= 2 && e.deltaY < -6 && !isAnimatingReveal) {
          e.preventDefault();
          restoreHero();
        } else if (isAnimatingReveal && e.deltaY > 0) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    window.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length) touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    // Passive touchend check at the very top so mobile can restore the hero veil cleanly without blocking scrolling
    window.addEventListener(
      "touchend",
      (e) => {
        if (!isRevealed || isAnimatingReveal || window.scrollY > 2) return;
        const endY = e.changedTouches?.[0]?.clientY ?? touchStartY;
        const dy = touchStartY - endY;
        if (dy < -24) {
          restoreHero();
        }
      },
      { passive: true }
    );

    window.addEventListener("keydown", (e) => {
      if (!isRevealed && window.scrollY <= 4 && (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ")) {
        e.preventDefault();
        revealHero();
      } else if (isRevealed && window.scrollY <= 2 && e.key === "ArrowUp") {
        e.preventDefault();
        restoreHero();
      }
    });
  }
}

function applyLanguage(code) {
  if (!TRANSLATIONS[code]) code = "en";
  currentLang = code;
  setSavedLang(code);

  const langMeta = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  document.documentElement.lang = langMeta.code;
  document.documentElement.dir = langMeta.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const val = t(key);
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if (val) el.setAttribute("placeholder", val);
  });

  // Update dynamic Brand Guideline buttons on stacking cards
  document.querySelectorAll(".guideline-link-btn span").forEach((span) => {
    span.textContent = t("brandGuidelineBtn");
  });

  // Update slogan bar text immediately
  const sloganText = document.getElementById("sloganText");
  if (sloganText) {
    sloganText.textContent = (TRANSLATIONS[currentLang]?.taglines || TRANSLATIONS.en.taglines)[0];
  }

  // Highlight active language button & update trigger label in footer
  const activeLabel = document.getElementById("footerLangCurrent");
  if (activeLabel) activeLabel.textContent = langMeta.label;

  document.querySelectorAll(".footer-lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function initLanguageSwitcher() {
  const picker = document.getElementById("footerLangBar");
  if (picker) {
    const activeMeta = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];
    const buttons = LANGUAGES.map(
      (l) => `
      <button type="button" class="footer-lang-btn${l.code === currentLang ? " is-active" : ""}" data-lang="${l.code}" aria-pressed="${l.code === currentLang}">
        <span>${escapeHtml(l.label)}</span>
        <span class="footer-lang-check" aria-hidden="true">✓</span>
      </button>
    `
    ).join("");

    const behanceHref = STUDIO_CONFIG.contact.behanceUrl || "https://www.behance.net/throughonegrain";

    picker.innerHTML = `
      <a class="footer-behance-link" href="${escapeHtml(behanceHref)}" target="_blank" rel="noopener noreferrer" aria-label="Behance" title="Behance">
        <svg viewBox="0 0 28 18" fill="currentColor" aria-hidden="true">
          <path d="M11.15 8.15c1.14-.55 1.85-1.58 1.85-2.95C13 2.55 11.02 1.2 8.08 1.2H1v15.4h7.56c3.28 0 5.44-1.62 5.44-4.54 0-1.92-.94-3.3-2.85-3.91ZM4.3 3.74h3.3c1.38 0 2.22.58 2.22 1.72 0 1.2-.84 1.76-2.22 1.76H4.3V3.74Zm3.66 10.32H4.3v-4.1h3.74c1.64 0 2.6.68 2.6 2.08 0 1.38-.96 2.02-2.68 2.02ZM23.56 3.55h-6.18V1.9h6.18v1.65Zm-3.04 1.67c-3.36 0-5.72 2.48-5.72 5.9 0 3.54 2.34 5.76 5.84 5.76 2.66 0 4.62-1.26 5.36-3.44h-2.94c-.44.8-1.26 1.24-2.34 1.24-1.58 0-2.64-.9-2.84-2.68h8.36c.08-.46.12-.96.12-1.44 0-3.28-2.26-5.34-5.84-5.34Zm-2.58 4.68c.22-1.44 1.18-2.36 2.58-2.36 1.42 0 2.34.9 2.52 2.36h-5.1Z"/>
        </svg>
      </a>
      <span class="footer-lang-divider" aria-hidden="true"></span>
      <div class="footer-lang-box" id="footerLangBox">
        <button type="button" class="footer-lang-trigger" id="footerLangTrigger" aria-expanded="false" aria-haspopup="listbox">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5"/>
            <path d="M2.5 12h19"/>
            <path d="M12 2.5a14.5 14.5 0 0 1 0 19"/>
            <path d="M12 2.5a14.5 14.5 0 0 0 0 19"/>
          </svg>
          <span id="footerLangCurrent">${escapeHtml(activeMeta.label)}</span>
        </button>
        <div class="footer-lang-menu" role="listbox" aria-label="Choose language">
          ${buttons}
        </div>
      </div>
    `;

    const langBox = picker.querySelector("#footerLangBox");
    const trigger = picker.querySelector("#footerLangTrigger");
    let hideTimer = null;

    const setOpen = (open) => {
      clearTimeout(hideTimer);
      langBox?.classList.toggle("is-open", open);
      trigger?.setAttribute("aria-expanded", String(open));
    };

    langBox?.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) setOpen(true);
    });

    langBox?.addEventListener("mouseleave", () => {
      if (window.innerWidth > 768) {
        hideTimer = setTimeout(() => setOpen(false), 160);
      }
    });

    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!langBox?.classList.contains("is-open"));
    });

    picker.querySelectorAll(".footer-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        setOpen(false);
        if (!nextLang || nextLang === currentLang) return;
        setSavedLang(nextLang);
        document.body.classList.add("is-page-leaving");
        setTimeout(() => {
          window.scrollTo(0, 0);
          window.location.href = window.location.pathname + window.location.search;
        }, 220);
      });
    });

    document.addEventListener("click", (e) => {
      if (!langBox?.contains(e.target)) setOpen(false);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  applyLanguage(currentLang);
}

function initShowcaseSection() {
  const track = document.getElementById("showcaseTrack");
  const dotsWrap = document.getElementById("showcaseDots");
  const playToggle = document.getElementById("showcasePlayToggle");
  if (!track || !SHOWCASE_SLIDES.length) return;

  const slides = SHOWCASE_SLIDES.map((item, idx) => {
    const el = document.createElement("article");
    el.className = `showcase-slide${idx === 0 ? " is-active" : ""}`;
    el.style.setProperty("--slide-bg", item.bg || "#163300");
    el.innerHTML = `
      <img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
      <div class="showcase-slide-caption">
        <span class="showcase-slide-tag">${escapeHtml(item.tag)}</span>
        <span class="showcase-slide-title">${escapeHtml(item.title)}</span>
      </div>
    `;
    el.addEventListener("click", () => goToSlide(idx));
    track.appendChild(el);
    return el;
  });

  const dots = [];
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `showcase-dot${idx === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.innerHTML = `<span class="showcase-dot-fill" aria-hidden="true"></span>`;
      dot.addEventListener("click", () => {
        goToSlide(idx);
        startAuto();
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });
  }

  let activeIdx = 0;
  let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let autoTimer = null;

  function syncActive(idx) {
    activeIdx = idx;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === activeIdx));
    dots.forEach((d, i) => {
      const isCurrent = i === activeIdx;
      d.classList.remove("is-active");
      if (isCurrent) {
        void d.offsetWidth; // restart 3s story fill animation cleanly
        d.classList.add("is-active");
      }
    });
  }

  function goToSlide(idx) {
    const target = ((idx % slides.length) + slides.length) % slides.length;
    const el = slides[target];
    if (el) {
      const targetLeft = el.offsetLeft - (track.clientWidth - el.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
    syncActive(target);
  }

  function startAuto() {
    clearInterval(autoTimer);
    if (isPaused) return;
    autoTimer = setInterval(() => {
      goToSlide(activeIdx + 1);
    }, 3000);
  }

  function updatePlayUI() {
    if (!playToggle) return;
    playToggle.setAttribute("aria-pressed", String(isPaused));
    playToggle.setAttribute("aria-label", isPaused ? "Play gallery" : "Pause gallery");
    const pauseIcon = playToggle.querySelector(".icon-pause");
    const playIcon = playToggle.querySelector(".icon-play");
    if (pauseIcon) pauseIcon.style.display = isPaused ? "none" : "";
    if (playIcon) playIcon.style.display = isPaused ? "" : "none";
    dotsWrap?.classList.toggle("is-paused", isPaused);
  }

  playToggle?.addEventListener("click", () => {
    isPaused = !isPaused;
    updatePlayUI();
    if (isPaused) clearInterval(autoTimer);
    else startAuto();
  });

  let scrollTimer = null;
  track.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const centerX = track.scrollLeft + track.clientWidth / 2;
        let bestIdx = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
          const slideCenter = s.offsetLeft + s.clientWidth / 2;
          const dist = Math.abs(slideCenter - centerX);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        syncActive(bestIdx);
      }, 70);
    },
    { passive: true }
  );

  updatePlayUI();
  startAuto();
}

function initGuidelinePage() {
  const root = document.getElementById("guidelinePageRoot");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const idx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === projectId)
  );
  const p = PROJECTS[idx] || PROJECTS[0];
  if (!p) return;

  const g = p.guideline || {};
  document.title = `${p.client} — ${t("guidelineLabel")} · One Grain`;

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

  root.innerHTML = `
    <section class="guideline-page-hero">
      <div class="about-inner">
        <a href="./index.html#project=work:${idx}" class="guideline-back-link" data-page-transition>
          ← <span data-i18n="navBrandIdentity">${escapeHtml(t("navBrandIdentity"))}</span>
        </a>
        <p class="intro-eyebrow">${escapeHtml(p.scope)} · ${escapeHtml(p.year)}</p>
        <h1 class="guideline-page-title">${escapeHtml(p.client)}</h1>
        <p class="guideline-page-summary">${escapeHtml(g.summary || p.description)}</p>
        ${
          g.pdfUrl
            ? `<a class="guideline-page-cta" href="${escapeHtml(g.pdfUrl)}" target="_blank" rel="noopener noreferrer" data-i18n="openPdfBtn">${escapeHtml(t("openPdfBtn"))}</a>`
            : ""
        }
      </div>
    </section>

    <section class="guideline-page-details" aria-label="Brand specification">
      <div class="about-inner guideline-page-grid">
        <div class="guideline-page-preview">
          <img src="${escapeHtml(p.media)}" alt="${escapeHtml(p.client)} brand guideline visual" />
        </div>

        <div class="guideline-page-specs">
          ${
            g.clearSpace
              ? `
            <div class="guideline-spec-block">
              <p class="guideline-spec-label" data-i18n="clearSpaceLabel">${escapeHtml(t("clearSpaceLabel"))}</p>
              <p class="guideline-spec-text">${escapeHtml(g.clearSpace)}</p>
            </div>
          `
              : ""
          }

          ${
            (g.colors || []).length
              ? `
            <div class="guideline-spec-block">
              <p class="guideline-spec-label" data-i18n="colorPaletteLabel">${escapeHtml(t("colorPaletteLabel"))}</p>
              ${buildColorHuntPaletteHtml(p)}
            </div>
          `
              : ""
          }

          ${
            g.typography
              ? `
            <div class="guideline-spec-block">
              <p class="guideline-spec-label" data-i18n="typographyLabel">${escapeHtml(t("typographyLabel"))}</p>
              <p class="guideline-spec-text">${escapeHtml(g.typography)}</p>
            </div>
          `
              : ""
          }

          ${
            appsHtml
              ? `
            <div class="guideline-spec-block">
              <p class="guideline-spec-label" data-i18n="applicationsLabel">${escapeHtml(t("applicationsLabel"))}</p>
              <div class="guideline-tags">${appsHtml}</div>
            </div>
          `
              : ""
          }
        </div>
      </div>
    </section>
  `;

  bindColorHuntPalette(root, p);

  root.querySelectorAll("a[data-page-transition]").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      e.preventDefault();
      navigateWithTransition(href);
    });
  });
}

/* ================================
   10. Standalone Favorites Page
   ================================ */
function initFavoritesPage() {
  const root = document.getElementById("favoritesPageRoot");
  if (!root) return;

  let savedNote = "";

  function updateSendLinks() {
    const items = getFavoriteItems();
    const noteInput = root.querySelector("#favCustomNote");
    savedNote = noteInput ? noteInput.value : savedNote;
    const msg = buildFavoriteMessage(items, savedNote);
    const { whatsappNumber, telegramUsername, email } = STUDIO_CONFIG.contact;

    const waBtn = root.querySelector("#favPageWhatsapp");
    const tgBtn = root.querySelector("#favPageTelegram");
    const mailBtn = root.querySelector("#favPageEmail");

    if (waBtn) waBtn.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    if (tgBtn) tgBtn.href = `https://t.me/${telegramUsername}?text=${encodeURIComponent(msg)}`;
    if (mailBtn) mailBtn.href = `mailto:${email}?subject=${encodeURIComponent("Favorite Styles — One Grain")}&body=${encodeURIComponent(msg)}`;
  }

  function render() {
    const items = getFavoriteItems();

    if (!items.length) {
      root.innerHTML = `
        <div class="fav-page-empty">
          <p class="fav-empty">${escapeHtml(t("favEmpty"))}</p>
          <a href="./index.html#work" class="fav-send-btn fav-send-btn--primary" data-page-transition>${escapeHtml(t("exploreBrandIdentity"))}</a>
        </div>
      `;
      root.querySelectorAll("a[data-page-transition]").forEach((link) => {
        link.addEventListener("click", (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          navigateWithTransition(link.getAttribute("href"));
        });
      });
      return;
    }

    const cardsHtml = items
      .map(
        (item) => `
      <div class="fav-page-card">
        <a href="./index.html#project=${item.section}:${item.idx}" class="fav-page-card-link" data-page-transition>
          <span class="fav-page-thumb" style="--thumb-bg:${escapeHtml(item.bg || "#163300")}">
            ${item.isVideo ? "▶" : `<img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.client)}" loading="lazy" />`}
          </span>
          <span class="fav-page-card-info">
            <span class="fav-page-card-title">${escapeHtml(item.client)}</span>
            <span class="fav-page-card-sub">${escapeHtml(item.sectionLabel)} · ${escapeHtml(item.scope)}</span>
          </span>
        </a>
        <button type="button" class="fav-remove-btn" data-page-fav-remove="${escapeHtml(item.key)}" aria-label="Remove ${escapeHtml(item.client)}">✕</button>
      </div>
    `
      )
      .join("");

    root.innerHTML = `
      <div class="favorites-layout">
        <div class="fav-page-list-col">
          <div class="fav-curtain-head">
            <p class="curtain-eyebrow">${escapeHtml(t("favTitle"))} · ${items.length}</p>
            <button type="button" class="fav-clear-btn" id="favPageClearBtn">${escapeHtml(t("favClear"))}</button>
          </div>
          <div class="fav-page-list">${cardsHtml}</div>
        </div>

        <div class="fav-composer">
          <label class="fav-note-label" for="favCustomNote">${escapeHtml(t("favNoteLabel"))}</label>
          <textarea id="favCustomNote" class="fav-note-input" rows="4" placeholder="${escapeHtml(t("favNotePlaceholder"))}">${escapeHtml(savedNote)}</textarea>

          <p class="fav-send-heading">${escapeHtml(t("favSendHeading"))}</p>
          <div class="fav-composer-actions">
            <a id="favPageWhatsapp" class="fav-send-btn fav-send-btn--primary" href="#" target="_blank" rel="noopener noreferrer">${escapeHtml(t("favSendWhatsapp"))}</a>
            <a id="favPageTelegram" class="fav-send-btn" href="#" target="_blank" rel="noopener noreferrer">${escapeHtml(t("favSendTelegram"))}</a>
            <a id="favPageEmail" class="fav-send-btn" href="#">${escapeHtml(t("favSendEmail"))}</a>
          </div>
        </div>
      </div>
    `;

    updateSendLinks();

    const noteInput = root.querySelector("#favCustomNote");
    noteInput?.addEventListener("input", updateSendLinks);

    root.querySelector("#favPageTelegram")?.addEventListener("click", async () => {
      const currentItems = getFavoriteItems();
      if (!currentItems.length) return;
      try {
        await navigator.clipboard.writeText(buildFavoriteMessage(currentItems, noteInput?.value || ""));
        showToast("Style message copied for Telegram");
      } catch {
        // Opens Telegram directly
      }
    });

    root.querySelectorAll("[data-page-fav-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-page-fav-remove");
        if (!key) return;
        toggleFavorite(key);
        render();
      });
    });

    root.querySelector("#favPageClearBtn")?.addEventListener("click", () => {
      clearFavorites();
      render();
    });

    root.querySelectorAll("a[data-page-transition]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithTransition(link.getAttribute("href"));
      });
    });
  }

  render();
}

/* ================================
   10b. Standalone All Logos Archive Page
   (Apple-minimalist 2-column showcase)
   ================================ */
function initLogosArchivePage() {
  const grid = document.getElementById("logosArchiveGrid");
  if (!grid || !PROJECTS.length) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const guidelineControl = project.guidelineUrl
      ? `<a class="logo-archive-link" href="${escapeHtml(project.guidelineUrl)}" target="_blank" rel="noopener noreferrer">Brand Guideline ↗</a>`
      : project.guideline
      ? `<button type="button" class="logo-archive-link" data-guideline-id="${escapeHtml(project.id)}">Brand Guideline ↗</button>`
      : "";

    return `
      <article class="logo-archive-card" id="logo-${escapeHtml(project.id)}">
        <div class="logo-archive-media" style="--archive-bg:${escapeHtml(project.bg || "#f5f5f7")}">
          <img src="${escapeHtml(project.media)}" alt="${escapeHtml(project.client)} — ${escapeHtml(project.title)}" loading="lazy" decoding="async" />
          <button type="button" class="card-fav-btn logo-archive-fav" data-fav-key="work:${escapeHtml(project.id)}" aria-label="Save ${escapeHtml(project.client)} style" aria-pressed="false" title="Save style">
            ${HEART_SVG}
          </button>
        </div>

        <div class="logo-archive-body">
          <div class="logo-archive-meta">
            <span>${escapeHtml(project.logoType || project.scope)}</span>
            ${project.year ? `<span>· ${escapeHtml(project.year)}</span>` : ""}
          </div>
          <h2 class="logo-archive-title">${escapeHtml(project.client)}</h2>
          <p class="logo-archive-sub">${escapeHtml(project.title)}</p>
          <p class="logo-archive-desc">${escapeHtml(project.description)}</p>
          ${guidelineControl ? `<div class="logo-archive-actions">${guidelineControl}</div>` : ""}
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-guideline-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGuideline(btn.getAttribute("data-guideline-id"));
    });
  });

  grid.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-fav-key");
      if (key) toggleFavorite(key);
    });
  });

  // If navigated with #logo-<id>, glide smoothly to that card
  if (window.location.hash.startsWith("#logo-")) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }
}

/* ================================
   10c. Interactive Project Inquiry / Brief Form (contact.html)
   ================================ */
function initProjectBriefForm() {
  const form = document.getElementById("projectBriefForm");
  if (!form) return;

  const serviceBtns = Array.from(form.querySelectorAll("[data-brief-service]"));
  const budgetBtns = Array.from(form.querySelectorAll("[data-brief-budget]"));
  const timelineBtns = Array.from(form.querySelectorAll("[data-brief-timeline]"));
  const nameInput = form.querySelector("#briefName");
  const contactInput = form.querySelector("#briefContact");
  const projectInput = form.querySelector("#briefProject");
  const waBtn = form.querySelector("#briefSendWhatsappBtn");
  const liveSummary = form.querySelector("#briefLiveSummary");

  function syncLiveSummary() {
    if (!liveSummary) return;
    const services = serviceBtns
      .filter((b) => b.classList.contains("is-selected"))
      .map((b) => b.textContent.trim());
    const budget =
      budgetBtns.find((b) => b.classList.contains("is-selected"))?.textContent.trim() || "";
    const timeline =
      timelineBtns.find((b) => b.classList.contains("is-selected"))?.textContent.trim() || "";
    const parts = [services.length ? services.join(" + ") : "Brand Identity", budget, timeline].filter(Boolean);
    liveSummary.innerHTML = `<span class="brief-live-dot" aria-hidden="true"></span><span>${escapeHtml(parts.join("  ·  "))}</span>`;
  }

  const motionServiceBtn = serviceBtns.find((b) =>
    (b.getAttribute("data-brief-service") || "").toLowerCase().includes("motion")
  );
  const lowBudgetBtn = budgetBtns.find(
    (b) => (b.getAttribute("data-brief-budget") || "").includes("300")
  );
  const nextBudgetBtn = budgetBtns.find(
    (b) => (b.getAttribute("data-brief-budget") || "").includes("600 – $1,200")
  );

  function syncMotionBudgetRule() {
    if (!lowBudgetBtn) return;
    const motionSelected = Boolean(motionServiceBtn?.classList.contains("is-selected"));
    lowBudgetBtn.disabled = motionSelected;
    lowBudgetBtn.classList.toggle("is-disabled", motionSelected);
    if (motionSelected && lowBudgetBtn.classList.contains("is-selected")) {
      lowBudgetBtn.classList.remove("is-selected");
      lowBudgetBtn.setAttribute("aria-pressed", "false");
      if (nextBudgetBtn) {
        nextBudgetBtn.classList.add("is-selected");
        nextBudgetBtn.setAttribute("aria-pressed", "true");
      }
    }
  }

  // Multi-select services
  serviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = !btn.classList.contains("is-selected");
      btn.classList.toggle("is-selected", next);
      btn.setAttribute("aria-pressed", String(next));
      syncMotionBudgetRule();
      syncLiveSummary();
    });
  });

  // Single-select budget
  budgetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      budgetBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
      syncLiveSummary();
    });
  });

  // Single-select timeline
  timelineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      timelineBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
      syncLiveSummary();
    });
  });

  syncMotionBudgetRule();
  syncLiveSummary();

  function buildBriefText() {
    const services = serviceBtns
      .filter((b) => b.classList.contains("is-selected"))
      .map((b) => b.getAttribute("data-brief-service"));
    const budget =
      budgetBtns.find((b) => b.classList.contains("is-selected"))?.getAttribute("data-brief-budget") ||
      "Not specified";
    const timeline =
      timelineBtns.find((b) => b.classList.contains("is-selected"))?.getAttribute("data-brief-timeline") ||
      "Flexible";

    const name = nameInput?.value.trim() || "—";
    const contact = contactInput?.value.trim() || "—";
    const project = projectInput?.value.trim() || "—";
    const servicesLine = services.length ? services.join(", ") : "Brand Identity";

    return [
      "Hi One Grain! Here is my project brief:",
      "",
      `• Services: ${servicesLine}`,
      `• Estimated Budget: ${budget}`,
      `• Timeline: ${timeline}`,
      `• Name / Brand: ${name}`,
      `• Contact: ${contact}`,
      `• About the Project: ${project}`,
    ].join("\n");
  }

  function hasBasicInfo() {
    const hasName = Boolean(nameInput?.value.trim());
    const hasContact = Boolean(contactInput?.value.trim());
    if (!hasName && !hasContact) {
      showToast(t("briefValidationMsg") || "Please enter your name or contact info first.");
      nameInput?.focus();
      return false;
    }
    return true;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!hasBasicInfo()) return;
    const body = buildBriefText();
    const { email, emailSubject } = STUDIO_CONFIG.contact;
    const brandName = nameInput?.value.trim();
    const subject = brandName ? `${emailSubject} — ${brandName}` : emailSubject;

    try {
      await navigator.clipboard.writeText(body);
    } catch {
      // Ignore clipboard permission errors
    }

    showToast(t("briefSentToast") || "Project brief ready — opening email client");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  waBtn?.addEventListener("click", () => {
    const body = buildBriefText();
    const { whatsappNumber } = STUDIO_CONFIG.contact;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

/* ================================
   10d. Minimalist FAQ Accordion
   ================================ */
function initFaqAccordion() {
  const list = document.getElementById("faqList");
  if (!list) return;

  const items = Array.from(list.querySelectorAll(".faq-item"));
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ================================
   10e. Digital Store & Checkout Flow (store.html)
   ================================ */
const STORE_USER_KEY = "onegrain_store_user";

function getStoreUser() {
  try {
    const raw = localStorage.getItem(STORE_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveStoreUser(user) {
  try {
    if (user) localStorage.setItem(STORE_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORE_USER_KEY);
  } catch {
    // ignore storage errors
  }
}

function initStorePage() {
  const grid = document.getElementById("storeGrid");
  const modal = document.getElementById("storeCheckoutModal");
  if (!grid || !STORE_PRODUCTS?.length) return;

  const appleSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>`;

  const paymentLogosHtml = `
    <div class="payment-logos-row" aria-label="Accepted payment methods">
      <span class="payment-logo-pill payment-logo-pill--apple" title="Apple Pay" aria-label="Apple Pay">
        ${appleSvg}
        <span>Pay</span>
      </span>
      <span class="payment-logo-pill payment-logo-pill--visa" title="Visa" aria-label="Visa">
        <svg viewBox="0 0 60 20" aria-hidden="true">
          <text x="50%" y="15" text-anchor="middle" fill="#1A1F71" font-family="-apple-system, BlinkMacSystemFont, Inter, sans-serif" font-weight="900" font-style="italic" font-size="16" letter-spacing="-0.5">VISA</text>
        </svg>
      </span>
      <span class="payment-logo-pill payment-logo-pill--mc" title="Mastercard" aria-label="Mastercard">
        <svg viewBox="0 0 38 24" aria-hidden="true">
          <circle cx="14" cy="12" r="8.5" fill="#EB001B"/>
          <circle cx="24" cy="12" r="8.5" fill="#F79E1B" fill-opacity="0.9"/>
        </svg>
      </span>
      <span class="payment-logo-pill payment-logo-pill--amex" title="American Express" aria-label="American Express">
        <svg viewBox="0 0 56 20" aria-hidden="true">
          <text x="50%" y="14.5" text-anchor="middle" fill="#006FCF" font-family="-apple-system, BlinkMacSystemFont, Inter, sans-serif" font-weight="800" font-size="11.5" letter-spacing="0.4">AMEX</text>
        </svg>
      </span>
    </div>
  `;

  grid.innerHTML = STORE_PRODUCTS.map((item) => {
    const isFree = !item.price || item.price <= 0;
    return `
    <article class="store-card" data-product-id="${escapeHtml(item.id)}">
      <div class="store-media" style="--store-bg:${escapeHtml(item.bg || "#ffffff")}">
        <img src="${escapeHtml(item.media)}" alt="${escapeHtml(item.title)}" loading="eager" />
        <span class="store-price-tag">${isFree ? "Free" : `$${escapeHtml(item.price)}`}</span>
      </div>

      <div class="store-body">
        <div class="store-meta-top">
          <span class="store-category">${escapeHtml(item.category)}</span>
          <span class="store-format">${escapeHtml(item.format)}</span>
        </div>

        <h2 class="store-title">${escapeHtml(item.title)}</h2>
        <p class="store-desc">${escapeHtml(item.description)}</p>

        <div class="store-perks">
          <span class="store-perk">✓ ${isFree ? "Free instant PDF download" : escapeHtml(t("storeInstantEmail"))}</span>
          ${isFree ? "" : paymentLogosHtml}
        </div>

        <div class="store-card-footer">
          <div class="store-price-block">
            <span class="store-price-val">${isFree ? "Free" : `$${escapeHtml(item.price)}`}</span>
            ${isFree ? "" : `<span class="store-price-cur">${escapeHtml(item.currency || "USD")}</span>`}
          </div>
          ${
            isFree && item.downloadFile
              ? `<a class="store-buy-btn" href="${escapeHtml(item.downloadFile)}" download="Calendar.pdf">Download Free ↓</a>`
              : `<button type="button" class="store-buy-btn" data-store-buy="${escapeHtml(item.id)}">${escapeHtml(t("storeBuyNow"))} — $${escapeHtml(item.price)}</button>`
          }
        </div>
      </div>
    </article>
  `;
  }).join("");

  function closeCheckout() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) modal.hidden = true;
    }, 300);
  }

  function renderCheckout(product, step = "account") {
    if (!modal) return;
    const user = getStoreUser();
    const activeStep = step === "account" && user?.email ? "payment" : step;

    let bodyHtml = "";

    if (activeStep === "account") {
      bodyHtml = `
        <div class="checkout-step">
          <p class="checkout-step-label">Step 1 · Account</p>
          <h3 class="checkout-step-title">${escapeHtml(t("storeAccountTitle"))}</h3>

          <button type="button" class="checkout-apple-btn" id="checkoutAppleBtn">
            ${appleSvg}
            <span>${escapeHtml(t("storeContinueApple"))}</span>
          </button>

          <div class="checkout-divider"><span>${escapeHtml(t("storeOrEmail"))}</span></div>

          <form class="checkout-form" id="checkoutAccountForm">
            <input type="text" class="brief-input" id="checkoutName" placeholder="${escapeHtml(t("storeNamePlaceholder"))}" value="${escapeHtml(user?.name || "")}" autocomplete="name" />
            <input type="email" class="brief-input" id="checkoutEmail" placeholder="${escapeHtml(t("storeEmailPlaceholder"))}" value="${escapeHtml(user?.email || "")}" autocomplete="email" required />
            <button type="submit" class="store-buy-btn store-buy-btn--full">${escapeHtml(t("storeContinuePay"))}</button>
          </form>
        </div>
      `;
    } else if (activeStep === "payment") {
      bodyHtml = `
        <div class="checkout-step">
          <div class="checkout-user-bar">
            <div>
              <span class="checkout-user-label">${escapeHtml(t("storeInstantEmail"))}</span>
              <strong class="checkout-user-email">${escapeHtml(user?.email || "")}</strong>
            </div>
            <button type="button" class="checkout-switch-btn" id="checkoutSwitchUser">Change</button>
          </div>

          <div class="checkout-order-box">
            <div class="checkout-order-row">
              <span>${escapeHtml(product.title)}</span>
              <strong>$${escapeHtml(product.price)}.00 USD</strong>
            </div>
            ${paymentLogosHtml}
          </div>

          <p class="checkout-preview-note">${escapeHtml(t("storePreviewNote"))}</p>

          <button type="button" class="store-buy-btn store-buy-btn--full" id="checkoutPayNowBtn">
            ${escapeHtml(t("storePayNow"))} — $${escapeHtml(product.price)}.00
          </button>
        </div>
      `;
    } else if (activeStep === "done") {
      bodyHtml = `
        <div class="checkout-step checkout-done">
          <div class="checkout-done-icon" aria-hidden="true">✓</div>
          <h3 class="checkout-step-title">${escapeHtml(t("storeOrderSuccessTitle"))}</h3>
          <p class="checkout-done-text">${escapeHtml(t("storeOrderSuccessText"))}</p>
          <p class="checkout-done-email">${escapeHtml(user?.email || "")}</p>
          ${product.downloadFile ? `
            <a class="store-buy-btn" href="${escapeHtml(product.downloadFile)}" download="One-Grain-Calendar-2027.pdf">
              Download Calendar PDF ↓
            </a>
          ` : `
            <button type="button" class="store-buy-btn" id="checkoutDoneCloseBtn">Done</button>
          `}
        </div>
      `;
    }

    modal.innerHTML = `
      <div class="guideline-sheet checkout-sheet">
        <div class="guideline-topbar">
          <div class="guideline-topbar-actions">
            <button type="button" class="guideline-close-btn" id="closeCheckoutBtn" aria-label="Close checkout">✕</button>
          </div>
        </div>
        <div class="checkout-inner">
          <div class="checkout-product-mini">
            <img src="${escapeHtml(product.media)}" alt="${escapeHtml(product.title)}" />
            <div>
              <p class="checkout-mini-cat">${escapeHtml(product.category)}</p>
              <h2 class="checkout-mini-title" id="storeCheckoutTitle">${escapeHtml(product.title)}</h2>
              <p class="checkout-mini-price">$${escapeHtml(product.price)}.00 ${escapeHtml(product.currency || "USD")}</p>
            </div>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `;

    modal.querySelector("#closeCheckoutBtn")?.addEventListener("click", closeCheckout);
    modal.querySelector("#checkoutDoneCloseBtn")?.addEventListener("click", closeCheckout);

    modal.querySelector("#checkoutAppleBtn")?.addEventListener("click", () => {
      const emailInput = modal.querySelector("#checkoutEmail");
      const appleEmail = emailInput?.value.trim() || "appleid@icloud.com";
      saveStoreUser({ provider: "apple", name: "Apple ID User", email: appleEmail });
      showToast("Signed in with Apple ID");
      renderCheckout(product, "payment");
    });

    modal.querySelector("#checkoutAccountForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = modal.querySelector("#checkoutEmail")?.value.trim() || "";
      const name = modal.querySelector("#checkoutName")?.value.trim() || "";
      if (!email || !email.includes("@")) {
        showToast("Please enter a valid email address");
        modal.querySelector("#checkoutEmail")?.focus();
        return;
      }
      saveStoreUser({ provider: "email", name, email });
      renderCheckout(product, "payment");
    });

    modal.querySelector("#checkoutSwitchUser")?.addEventListener("click", () => {
      saveStoreUser(null);
      renderCheckout(product, "account");
    });

    modal.querySelector("#checkoutPayNowBtn")?.addEventListener("click", () => {
      const currentUser = getStoreUser();
      if (product.checkoutUrl) {
        const sep = product.checkoutUrl.includes("?") ? "&" : "?";
        const url = `${product.checkoutUrl}${sep}prefilled_email=${encodeURIComponent(currentUser?.email || "")}`;
        window.open(url, "_blank", "noopener,noreferrer");
        closeCheckout();
        return;
      }
      renderCheckout(product, "done");
      if (product.downloadFile) {
        const a = document.createElement("a");
        a.href = product.downloadFile;
        a.download = "One-Grain-Calendar-2027.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Downloading Calendar 2027 PDF...");
      }
    });
  }

  function openCheckout(productId) {
    const product = STORE_PRODUCTS.find((p) => p.id === productId);
    if (!product || !modal) return;
    renderCheckout(product, "account");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => modal.classList.add("is-open"));
    });
  }

  grid.querySelectorAll("[data-store-buy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCheckout(btn.getAttribute("data-store-buy"));
    });
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeCheckout();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCheckout();
  });
}

/* ================================
   10f. 5-Tone Color Palette Library (palettes.html)
   ================================ */
function getHexLuminance(hex = "#000000") {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return 0;
  const toLin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLin((num >> 16) & 255);
  const g = toLin((num >> 8) & 255);
  const b = toLin(num & 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(hexA, hexB) {
  const l1 = getHexLuminance(hexA);
  const l2 = getHexLuminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function getRecommendedTextColor(bgHex, paletteColors = []) {
  // Prefer the palette's own darkest or lightest tone if it passes strong WCAG AA/AAA (>= 6.5),
  // otherwise use crisp #FFFFFF or #111111 for guaranteed readability.
  const candidates = [paletteColors[0], paletteColors[paletteColors.length - 1], "#FFFFFF", "#111111"].filter(Boolean);
  let best = "#FFFFFF";
  let bestRatio = 0;

  // First check palette's own tones for strong harmonious contrast
  for (const cand of [paletteColors[0], paletteColors[paletteColors.length - 1]]) {
    if (!cand || cand.toLowerCase() === bgHex.toLowerCase()) continue;
    const ratio = getContrastRatio(bgHex, cand);
    if (ratio >= 6.5 && ratio > bestRatio) {
      bestRatio = ratio;
      best = cand.toUpperCase();
    }
  }
  if (bestRatio >= 6.5) return best;

  // Fallback to pure white or near-black based on highest contrast
  const whiteRatio = getContrastRatio(bgHex, "#FFFFFF");
  const darkRatio = getContrastRatio(bgHex, "#111111");
  return whiteRatio >= darkRatio ? "#FFFFFF" : "#111111";
}

function downloadFiveTonePng(palette) {
  const W = 1200;
  const H = 860;
  const pad = 48;
  const cardW = W - pad * 2;
  const cardH = 620;
  const colW = cardW / palette.colors.length;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(pad, pad, cardW, cardH, 28);
  else ctx.rect(pad, pad, cardW, cardH);
  ctx.clip();

  palette.colors.forEach((hex, idx) => {
    const x = pad + idx * colW;
    const textCol = getRecommendedTextColor(hex, palette.colors);
    ctx.fillStyle = hex;
    ctx.fillRect(x, pad, colW + 1, cardH);

    ctx.fillStyle = textCol;
    ctx.font = "700 26px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(hex.toUpperCase(), x + colW / 2, pad + cardH - 76);

    ctx.font = "500 18px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
    ctx.globalAlpha = 0.85;
    ctx.fillText(`Aa · Text ${textCol}`, x + colW / 2, pad + cardH - 42);
    ctx.globalAlpha = 1;
  });
  ctx.restore();

  ctx.textAlign = "left";
  ctx.fillStyle = "#163300";
  ctx.font = "700 36px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
  ctx.fillText(palette.name, pad, pad + cardH + 64);

  ctx.fillStyle = "rgba(22, 51, 0, 0.52)";
  ctx.font = "500 22px -apple-system, BlinkMacSystemFont, Inter, sans-serif";
  ctx.fillText("5-Tone Brand Color Palette · theonegrain.com", pad, pad + cardH + 106);

  const link = document.createElement("a");
  link.download = `${palette.id}-palette.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded ${palette.name} PNG`);
}

function initPalettesPage() {
  const grid = document.getElementById("palettesGrid");
  const catsWrap = document.getElementById("paletteCategories");
  const searchInput = document.getElementById("paletteSearchInput");
  if (!grid || !BRAND_PALETTES?.length) return;

  let activeCat = "all";
  let query = "";

  function buildWhatsappPaletteUrl(palette) {
    const { whatsappNumber } = STUDIO_CONFIG.contact;
    const codes = palette.colors.map((c) => c.toUpperCase()).join(", ");
    const msg =
      currentLang === "ku"
        ? `سڵاو One Grain! ئەم کەڵەر پالێتەم هەڵبژاردووە بۆ براندەکەم:\n• ${palette.name}\n• ڕەنگەکان: ${codes}`
        : currentLang === "ar"
        ? `مرحباً One Grain! اخترت باليت الألوان هذا لعلامتي التجارية:\n• ${palette.name}\n• الألوان: ${codes}`
        : `Hi One Grain! I love this 5-tone color palette for my brand:\n• ${palette.name}\n• Colors: ${codes}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function renderCategories() {
    if (!catsWrap) return;
    const likedCount = getLikedPalettes().filter((id) => BRAND_PALETTES.some((p) => p.id === id)).length;
    const cats = [
      ...PALETTE_CATEGORIES,
      ...(likedCount > 0 ? [{ id: "liked", label: `♥ Saved (${likedCount})` }] : []),
    ];
    catsWrap.innerHTML = cats
      .map(
        (c) => `
      <button type="button" class="palettes-cat-pill${activeCat === c.id ? " is-active" : ""}" data-pal-cat="${escapeHtml(c.id)}" role="tab" aria-selected="${String(activeCat === c.id)}">
        ${escapeHtml(c.label)}
      </button>
    `
      )
      .join("");

    catsWrap.querySelectorAll("[data-pal-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-pal-cat") || "all";
        renderCategories();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const likedSet = new Set(getLikedPalettes());
    const q = query.trim().toLowerCase();
    const filtered = BRAND_PALETTES.filter((p) => {
      if (activeCat === "liked" && !likedSet.has(p.id)) return false;
      if (activeCat !== "all" && activeCat !== "liked" && p.category !== activeCat) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.category} ${p.tags} ${p.colors.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<p class="palettes-empty">No palettes found matching "${escapeHtml(query.trim())}".</p>`;
      return;
    }

    const textLabel = t("palettesTextHint") || "Text";
    const sendLabel = t("palettesSendStudio") || "Send to One Grain ↗";

    grid.innerHTML = filtered
      .map((palette) => {
        const isLiked = likedSet.has(palette.id);
        const waUrl = buildWhatsappPaletteUrl(palette);
        const stripsHtml = palette.colors
          .map((hex) => {
            const recText = getRecommendedTextColor(hex, palette.colors);
            return `
            <button type="button" class="pal-strip" style="background:${escapeHtml(hex)};color:${escapeHtml(recText)}" data-pal-copy="${escapeHtml(hex.toUpperCase())}" title="Copy ${escapeHtml(hex.toUpperCase())} · Recommended text: ${escapeHtml(recText)}">
              <span class="pal-strip-hex">${escapeHtml(hex.toUpperCase())}</span>
              <span class="pal-strip-text-guide">${escapeHtml(textLabel)}</span>
            </button>
          `;
          })
          .join("");

        return `
        <article class="pal-card" data-pal-id="${escapeHtml(palette.id)}">
          <div class="pal-strips">${stripsHtml}</div>
          <div class="pal-card-footer">
            <div class="pal-card-info">
              <h2 class="pal-card-name">${escapeHtml(palette.name)}</h2>
              <span class="pal-card-cat">${escapeHtml(palette.category)} · 5 tones</span>
            </div>
            <div class="pal-card-actions">
              <button type="button" class="pal-icon-btn pal-like-btn${isLiked ? " is-liked" : ""}" data-pal-like="${escapeHtml(palette.id)}" aria-label="Save ${escapeHtml(palette.name)}" aria-pressed="${String(isLiked)}" title="Save palette">
                ${HEART_SVG}
              </button>
              <button type="button" class="pal-icon-btn" data-pal-download="${escapeHtml(palette.id)}" aria-label="Download ${escapeHtml(palette.name)} PNG" title="Download PNG">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </button>
              <a class="pal-send-btn" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sendLabel)}</a>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-pal-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const hex = btn.getAttribute("data-pal-copy");
        if (!hex) return;
        try {
          await navigator.clipboard.writeText(hex);
        } catch {
          // ignore
        }
        const hexEl = btn.querySelector(".pal-strip-hex");
        if (hexEl) {
          const orig = hexEl.textContent;
          hexEl.textContent = "Copied!";
          setTimeout(() => {
            hexEl.textContent = orig;
          }, 900);
        }
        showToast(`Copied ${hex}`);
      });
    });

    grid.querySelectorAll("[data-pal-like]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pal-like");
        if (!id) return;
        const liked = toggleLikedPalette(id);
        btn.classList.toggle("is-liked", liked);
        btn.setAttribute("aria-pressed", String(liked));
        renderCategories();
        if (activeCat === "liked") renderGrid();
        showToast(liked ? "Palette saved" : "Removed from saved");
      });
    });

    grid.querySelectorAll("[data-pal-download]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pal-download");
        const pal = BRAND_PALETTES.find((p) => p.id === id);
        if (pal) downloadFiveTonePng(pal);
      });
    });
  }

  searchInput?.addEventListener("input", () => {
    query = searchInput.value;
    renderGrid();
  });

  renderCategories();
  renderGrid();
}

/* ================================
   10g. Standalone All Logo Motions Archive Page (motions.html)
   ================================ */
function initMotionsArchivePage() {
  const grid = document.getElementById("motionsArchiveGrid");
  if (!grid || !MOTION_PROJECTS.length) return;

  grid.innerHTML = MOTION_PROJECTS.map(
    (project, idx) => `
    <article class="logo-archive-card motion-archive-card" id="motion-${idx}">
      <div class="logo-archive-media motion-archive-media" style="--archive-bg:${escapeHtml(project.bg || "#0d0d12")}">
        ${buildVisualContent(project)}
        <button type="button" class="card-fav-btn logo-archive-fav" data-fav-key="motion:${idx}" aria-label="Save ${escapeHtml(project.client)} style" aria-pressed="false" title="Save style">
          ${HEART_SVG}
        </button>
      </div>

      <div class="logo-archive-body">
        <div class="logo-archive-meta">
          <span>${escapeHtml(project.scope)}</span>
          ${project.year ? `<span>· ${escapeHtml(project.year)}</span>` : ""}
        </div>
        <h2 class="logo-archive-title">${escapeHtml(project.client)}</h2>
        <p class="logo-archive-sub">${escapeHtml(project.title)}</p>
        <p class="logo-archive-desc">${escapeHtml(project.description)}</p>
      </div>
    </article>
  `
  ).join("");

  wireAudioButtons(grid);
  initVideoVisibilityPlayback();

  grid.querySelectorAll(".card-fav-btn[data-fav-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-fav-key");
      if (key) toggleFavorite(key);
    });
  });
}

/* ================================
   Init
   ================================ */
hydrateBrandSVGs();
hydrateContacts();
initHeroCarousel();
initAllStackSections();
initShowcaseSection();
initGuidelinePage();
initFavoritesPage();
initLogosArchivePage();
initMotionsArchivePage();
initFaqAccordion();
initNavigationExperience();
initPageTransitions();
initSloganBar();
initGuidelineModal();
initHeroLogoStrip();
initLanguageSwitcher();
initProjectBriefForm();
initStorePage();
initPalettesPage();
syncFavoriteUI();
initOpeningSequence();
