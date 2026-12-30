/**
 * One Grain — Brand Identity Projects & Logo Motion
 *
 * Brand Identity cards live in PROJECTS (with optional `guideline` object or `guidelineUrl`).
 * Logo Motion cards live in MOTION_PROJECTS.
 */
// Top Full-Bleed Hero Carousel (3 temporary slides — swap with your 3 custom hero images anytime)
export const HERO_SLIDES = [
  {
    media: "./assets/projects/01-one-grain-billboard.jpg",
    alt: "One Grain Brand Exhibition 01",
    bg: "#163300",
  },
  {
    media: "./assets/projects/hero-02-khaje-khanm.jpg",
    alt: "Khaje Khanm — Brand Identity",
    bg: "#6B240C",
  },
  {
    media: "./assets/projects/hero-03-nawand.jpg",
    alt: "Nawand — Medical Brand Identity",
    bg: "#FFFFFF",
  },
];

export const PROJECTS = [
  {
    id: "khaje-khanm",
    client: "خەجێ خانم · Khaje Khanm",
    title: "Warm Kurdish heritage identity for artisanal bakery & dairy.",
    logoType: "Illustrated Emblem & Calligraphy",
    scope: "Bakery & Dairy Identity · Packaging",
    year: "2026",
    description:
      "Bespoke Kurdish calligraphic wordmark united with a warm illustrated portrait emblem, organic dairy-spot patterns, and rich roasted earth tones.",
    media: "./assets/logos/logo-11.jpg",
    heroMedia: "./assets/projects/hero-02-khaje-khanm.jpg",
    bg: "#6B240C",
    ink: "#F5EFE6",
    guideline: {
      summary:
        "Khaje Khanm celebrates authentic Kurdish bakery, homemade dairy, and morning traditions — blending expressive hand-lettered Kurdish calligraphy with an iconic illustrated portrait mark and tactile packaging.",
      clearSpace:
        "Preserve generous breathing room equal to 25% of the emblem height on all sides. Apply in warm cream on deep cocoa (#6B240C) or cocoa ink on natural cream paper.",
      typography:
        "Custom hand-lettered Kurdish calligraphic emblem paired with clean modern Kurdish & Latin sans-serif typography across menus, bags, and signage.",
      applications: [
        "Bakery & Pastry Bags",
        "Takeaway Coffee Cups",
        "Print Menus & Cards",
        "Storefront & Display Signage",
      ],
      colors: [
        { name: "Deep Cocoa", hex: "#6B240C" },
        { name: "Terracotta Roast", hex: "#994D1C" },
        { name: "Harvest Gold", hex: "#E48F45" },
        { name: "Warm Cream", hex: "#F5EFE6" },
      ],
      pdfUrl: "./assets/guidelines/khaje-khanm-guideline.pdf",
      pageCount: 18,
    },
  },
  {
    id: "nawand",
    client: "ناوەند · Nawand",
    title: "Kurdish typographic mark tailored for modern healthcare.",
    logoType: "Kurdish Calligraphy",
    scope: "Medical Identity · Calligraphy",
    year: "2026",
    description:
      "Custom Kurdish calligraphic wordmark and soft organic medical cross engineered for crisp embroidery on uniforms, signage, and patient care.",
    media: "./assets/logos/logo-02.png",
    bg: "#FFF5F5",
    ink: "#8C1219",
    guideline: {
      summary:
        "At Nawand, our mission is to make high-quality healthcare and authentic pharmaceutical products accessible around the clock—uniting a bespoke Kurdish wordmark with a distinctive medical icon.",
      clearSpace:
        "SafeZone: 1/4 height of the logo (X) on all four sides. Available in Right-Aligned and Stacked Triangle lockups.",
      typography:
        "English: Noto Sans (Black, ExtraBold, Bold, Regular, Light). Kurdish & Arabic: SF Arabic Regular / Medium / Bold.",
      applications: [
        "Medical Scrubs & Uniforms",
        "Pharmaceutical Packaging",
        "Clinic Lightbox Signage",
        "Co-Marketing & Social Media",
      ],
      colors: [
        { name: "Nawand Red (179C)", hex: "#EA3424" },
        { name: "Muted Red (1797C)", hex: "#D02C27" },
        { name: "Dark Red (187C)", hex: "#9A1E16" },
        { name: "White (000C)", hex: "#FFFFFF" },
        { name: "Off White (2C)", hex: "#E3E4E5" },
        { name: "Grey (7C)", hex: "#A4A6A9" },
      ],
      pdfUrl: "./assets/guidelines/nawand-guideline.pdf",
      pageCount: 42,
    },
  },
  {
    id: "canan",
    client: "Canan Perfume",
    title: "Sculpted silhouette expressing grace, touch, and ritual.",
    logoType: "Symbol & Wordmark",
    scope: "Luxury Fragrance · Symbol & Type",
    year: "2026",
    description:
      "Built around the ritual of fragrance — capturing the shadowed silhouette of crossed wrists in a minimal, emotionally resonant perfume emblem.",
    media: "./assets/logos/logo-06.png",
    bg: "#540033",
    ink: "#EDE6D6",
    guideline: {
      summary:
        "For Canan Perfume, the identity was built around the ritual of fragrance — not the bottle, but the moment: spraying the wrists, gently crossing them, and pausing to inhale.",
      clearSpace: "Minimum clear space equals 25% of the symbol's total height on all sides to preserve the crossed-wrists negative-space silhouette.",
      typography: "Montserrat (Bold, Medium, Light) paired with the bespoke geometric Canan Perfume wordmark.",
      applications: ["Fragrance Flacons", "Rigid Gift Boxes", "Woven Brand Labels", "Outdoor & Boutique Signage"],
      colors: [
        { name: "Blackberry", hex: "#540033" },
        { name: "Gold Fever", hex: "#C4A767" },
        { name: "Nougat", hex: "#EDE6D6" },
      ],
      pdfUrl: "./assets/guidelines/canan-guideline.pdf",
      pageCount: 1,
    },
  },
  {
    id: "al-najah",
    client: "النجاح · Al-Najah",
    title: "Continuous-line Arabic mark inspired by rest and comfort.",
    logoType: "Arabic Lettering",
    scope: "Arabic Lettering · Hospitality",
    year: "2026",
    description:
      "Bespoke monoline lettering seamlessly integrating a pillow silhouette with fluid Arabic typography for bedding and sleep interiors.",
    media: "./assets/logos/logo-03.png",
    bg: "#261F1A",
    ink: "#F3ECE2",
    guideline: {
      summary:
        "Al-Najah unites an architectural pillow outline directly with the strokes of Arabic calligraphy in a single continuous monoline weight.",
      clearSpace: "Preserve generous breathing room (1.5x stroke height) around the outer pillow contour; avoid busy backgrounds without a soft dim overlay.",
      typography: "Custom Monoline Arabic Calligraphy paired with clean sans-serif sub-labels in warm linen or charcoal.",
      applications: ["Showroom Signage", "Woven Bedding Labels", "Packaging Ribbons", "Interior Lookbooks"],
      colors: [
        { name: "Pure Linen", hex: "#F3ECE2" },
        { name: "Warm Taupe", hex: "#A89984" },
        { name: "Espresso Wood", hex: "#261F1A" },
        { name: "Crisp White", hex: "#FFFFFF" },
      ],
    },
  },
  {
    id: "cloud",
    client: "Cloud",
    title: "Playful character-led identity built for street recall.",
    logoType: "Mascot & Wordmark",
    scope: "Brand Identity · Mascot & OOH",
    year: "2026",
    description:
      "Friendly rounded wordmark paired with an approachable polar mascot and vibrant sky-blue visual language across urban touchpoints.",
    media: "./assets/logos/logo-01.png",
    bg: "#D9F3FC",
    ink: "#063852",
    guidelinePending: true,
    guideline: {
      summary:
        "Cloud combines soft geometric letterforms with a subtle cloud motif inside the 'o', anchored by an expressive 3D polar bear mascot in knit winter cyan.",
      clearSpace: "Minimum clear space equal to the cap-height of 'C' on all four sides. Minimum digital width: 96px.",
      typography: "Primary display: Rounded Geometric Sans (Bold). Supporting UI copy: Inter Regular / Medium.",
      applications: ["Bus Shelter OOH", "Mascot Key Visuals", "App Icon & Packaging", "Social Campaigns"],
      colors: [
        { name: "Sky Cyan", hex: "#0CA7D8" },
        { name: "Ice Mist", hex: "#D9F3FC" },
        { name: "Deep Arctic", hex: "#063852" },
        { name: "Cloud White", hex: "#FFFFFF" },
      ],
    },
  },
  {
    id: "one-grain",
    client: "One Grain",
    title: "Independent brand identity tested down to wearable scale.",
    logoType: "Emblem & Serif Wordmark",
    scope: "Studio Identity · Digital Systems",
    year: "2026",
    description:
      "High-contrast serif wordmark, leaf-grain emblem, and modular UI pills crafted to stay legible from billboards to smartwatch screens.",
    media: "./assets/logos/logo-04.png",
    bg: "#9FE870",
    ink: "#163300",
    guidelinePending: true,
    guideline: {
      summary:
        "One Grain pairs Cæsura's sharp calligraphic serif cuts with a two-part organic grain/leaf symbol and high-contrast botanical lime and deep pine.",
      clearSpace: "Clear space equals the height of the leaf mark. Use the standalone leaf emblem for avatars and wrist-scale UI below 72px.",
      typography: "Wordmark: Cæsura Bold. Editorial Display: Fraunces. UI & Technical Specs: Inter & JetBrains Mono.",
      applications: ["Wearable & Social UI", "Outdoor Billboards", "Interactive Motion Systems", "Studio Guidelines"],
      colors: [
        { name: "Signal Lime", hex: "#92FF5F" },
        { name: "Studio Lime", hex: "#9FE870" },
        { name: "Botanical Pine", hex: "#163300" },
        { name: "Warm Cream", hex: "#F6F5EF" },
      ],
      pdfUrl: "./one%20grain%20branding3.pdf",
    },
  },
  {
    id: "BRIIZ",
    client: "BRIIZ",
    title: "Organic reed emblem paired with rounded geometric type.",
    logoType: "Botanical Mark",
    scope: "Visual Identity · Botanical Mark",
    year: "2026",
    description:
      "A calm, nature-rooted brand system combining flowing botanical linework and custom-constructed letterforms in deep forest green.",
    media: "./assets/logos/logo-05.png",
    bg: "#E6F4E7",
    ink: "#0D2D21",
    guideline: {
      summary:
        "BRIIZ balances a wind-swept organic branch icon above custom monoline rounded letterforms, evoking natural resilience and clean craftsmanship.",
      clearSpace: "Keep clear space equal to the height of the 'B' glyph around the stacked emblem + wordmark lockup.",
      typography: "Custom Rounded Monoline Display paired with minimal sans-serif body typography in deep evergreen.",
      applications: ["Eco Packaging", "Woven Tags", "Botanical Print Collateral", "Digital Storefront"],
      colors: [
        { name: "Deep Evergreen", hex: "#0D2D21" },
        { name: "Mint Mist", hex: "#E6F4E7" },
        { name: "Moss Accent", hex: "#6F8A3A" },
        { name: "Bark Warmth", hex: "#8B6B4A" },
      ],
    },
  },
  {
    id: "hawen",
    client: "هەوێن · Hawen.media",
    title: "Expressive Kurdish media identity on tactile print collateral.",
    logoType: "Kurdish Wordmark",
    scope: "Media Identity · Kurdish Wordmark",
    year: "2026",
    description:
      "Fluid bespoke Kurdish lettering paired with crisp Latin domain typography, contrasting warm gold against textured charcoal stock.",
    media: "./assets/logos/logo-07.png",
    bg: "#FFB100",
    ink: "#1A1815",
    guideline: {
      summary:
        "Hawen.media pairs bold calligraphic Kurdish script with clean modern Latin domain lockups on high-contrast golden amber and matte charcoal.",
      clearSpace: "Clear space equals the height of the diacritic dots above 'هەوێن'. Always apply gold foil or #FFB100 ink on dark charcoal surfaces.",
      typography: "Custom Kurdish Calligraphic Wordmark + Inter SemiBold for Latin web domain (Hawen.media).",
      applications: ["Press Folders & Stationery", "Broadcast Graphics", "Editorial Thumbnails", "Social Media Systems"],
      colors: [
        { name: "Hawen Gold", hex: "#FFB100" },
        { name: "Charcoal Stock", hex: "#1A1815" },
        { name: "Graphite Slate", hex: "#3B3A37" },
        { name: "Paper Highlight", hex: "#F6F4EF" },
      ],
    },
  },
  {
    id: "hussein-stationery",
    client: "Hussein Stationery",
    title: "Symbolic emblem uniting open pages, ink nib, and human insight.",
    logoType: "Symbol & Serif Wordmark",
    scope: "Brand Identity · Symbol & Wordmark",
    year: "2026",
    description:
      "Refined monochrome mark merging an open book, fountain pen nib, and rising human silhouette paired with a classic serif wordmark for Hussein Stationery.",
    media: "./assets/logos/logo-08.jpg",
    bg: "#0B1622",
    ink: "#E8F1F8",
    guideline: {
      summary:
        "Hussein Stationery unites an open book base with a fountain pen nib and ink droplet forming an abstract human silhouette, anchored by an authoritative serif wordmark.",
      clearSpace:
        "Maintain minimum clear space equal to the width of the top arc on all four sides. Always render in crisp white on dark surfaces or deep ink on light paper.",
      typography:
        "Classic high-contrast serif wordmark paired with clean neutral sans-serif for collateral and signage.",
      applications: ["Storefront Signage", "Stationery & Packaging", "Notebooks & Print", "Digital Platforms"],
      colors: [
        { name: "Midnight Ink", hex: "#0B1622" },
        { name: "Steel Blue", hex: "#2D4A62" },
        { name: "Mist White", hex: "#E8F1F8" },
        { name: "Pure White", hex: "#FFFFFF" },
      ],
    },
  },
  {
    id: "sayo-nutrition",
    client: "Sayo Nutrition",
    title: "Bold angular monogram built for performance and strength.",
    logoType: "Geometric Monogram",
    scope: "Sports Nutrition · Monogram & Type",
    year: "2026",
    description:
      "Sharp geometric SN crest and custom wide athletic wordmark engineered for supplement jars, apparel, and high-energy fitness touchpoints.",
    media: "./assets/logos/logo-09.jpg",
    bg: "#0B291E",
    ink: "#E8F5EE",
    guidelinePending: true,
    guideline: {
      summary:
        "Sayo Nutrition pairs a bold angular 'SN' shield emblem with a custom geometric athletic wordmark and a disciplined high-contrast monochrome color system.",
      clearSpace:
        "Preserve clear space equal to the height of the lower chevron block on all four sides to keep the emblem sharp at packaging and apparel scale.",
      typography:
        "Custom wide geometric athletic display wordmark paired with clean neutral sans-serif product specifications.",
      applications: ["Supplement Jars & Labels", "Athletic Apparel", "Gym Signage", "Digital Campaigns"],
      colors: [
        { name: "Black", hex: "#000000" },
        { name: "Very Dark Gray", hex: "#2C2C2C" },
        { name: "Dark Gray", hex: "#555555" },
        { name: "Light Gray", hex: "#D4D4D4" },
        { name: "White", hex: "#FFFFFF" },
      ],
      pdfUrl: "./assets/guidelines/sayo-nutrition-guideline.pdf",
      pageCount: 4,
    },
  },
  {
    id: "younik-board",
    client: "Younik Board",
    title: "Dual-script keyboard & translation mark built for iOS clarity.",
    logoType: "App Icon Mark",
    scope: "App Identity · Icon System",
    year: "2026",
    description:
      "Interlocking black and electric-blue dialogue hemispheres uniting 'A' and '文' into an instantly recognizable multilingual app icon.",
    media: "./assets/logos/logo-10.jpg",
    bg: "#EAF3FF",
    ink: "#0A1B33",
    guidelinePending: true,
    guideline: {
      summary:
        "Younik Board translates multilingual communication into a bold circular split-sphere mark pairing obsidian black and vibrant system blue for effortless legibility on home screens.",
      clearSpace:
        "Preserve minimum padding equal to 18% of the icon diameter inside rounded iOS/Android squircle containers.",
      typography:
        "SF Pro Display / Text (Medium & SemiBold) for native iOS interface legibility across Latin and multilingual scripts.",
      applications: ["iOS & Android App Icon", "App Store Assets", "In-App Onboarding", "Digital Campaigns"],
      colors: [
        { name: "Signal Blue", hex: "#0A7AFF" },
        { name: "Obsidian Ink", hex: "#0B0D10" },
        { name: "Ice Canvas", hex: "#EAF3FF" },
        { name: "Pure White", hex: "#FFFFFF" },
      ],
    },
  },
];

export const MOTION_PROJECTS = [
  {
    client: "Film Weston",
    title: "Playful festival mark brought to life in motion.",
    scope: "Logo Motion · Film Festival",
    year: "2026",
    description:
      "Custom timing curves, weight balance, and seamless loop pacing crafted to give the Film Weston emblem an unmistakable kinetic signature.",
    media: "./assets/motions/01-film-weston.mp4",
    landscape: true,
    bg: "#111A16",
    ink: "#92FF5F",
    hasAudio: true,
  },
  {
    client: "Fresh Days",
    title: "Organic rhythm for a fresh, nature-forward brand.",
    scope: "Logo Motion · Brand Identity",
    year: "2026",
    description:
      "Smooth frame choreography and natural easing bring the Fresh Days mark to life across digital touchpoints with clarity and warmth.",
    media: "./assets/motions/02-fresh-days.mp4",
    landscape: true,
    bg: "#1A2E1A",
    ink: "#B8E87A",
    hasAudio: true,
  },
  {
    client: "Oberspies Heimer",
    title: "Sophisticated motion language for a distinguished mark.",
    scope: "Logo Motion · Brand Reveal",
    year: "2026",
    description:
      "Precise timing, controlled opacity, and architectural reveal choreography that reflects the brand's refined, detail-driven identity.",
    media: "./assets/motions/03-oberspies-heimer.mp4",
    landscape: true,
    bg: "#F0EDE4",
    ink: "#2A2015",
    hasAudio: true,
  },
  {
    client: "Cotton",
    title: "Soft tactile motion crafted for a clean everyday brand.",
    scope: "Logo Motion · Brand Identity",
    year: "2026",
    description:
      "Gentle organic easing and clean reveal timing designed to express purity, softness, and everyday trust across digital campaigns.",
    media: "./assets/motions/05-cotton.mp4",
    landscape: true,
    bg: "#F4F6F8",
    ink: "#163300",
    hasAudio: true,
  },
  {
    client: "Crazy Games",
    title: "High-energy gaming mark animated with punchy bounce.",
    scope: "Logo Motion · Gaming Brand",
    year: "2026",
    description:
      "Dynamic squash-and-stretch timing and vibrant kinetic transitions engineered for instant brand recall across game intros and reels.",
    media: "./assets/motions/06-crazy-games.mp4",
    landscape: true,
    bg: "#18102B",
    ink: "#C7A4FF",
    hasAudio: true,
  },
  {
    client: "Landsick",
    title: "Atmospheric brand reveal built with fluid motion craft.",
    scope: "Logo Motion · Brand Reveal",
    year: "2026",
    description:
      "Expressive pacing, clean silhouettes, and rhythmic motion choreography crafted to give Landsick a memorable screen presence.",
    media: "./assets/motions/07-landsick.mp4",
    landscape: true,
    bg: "#10161C",
    ink: "#E5EEF5",
    hasAudio: true,
  },
  {
    client: "Locals Talk Li",
    title: "Conversational media mark brought to life with energy.",
    scope: "Logo Motion · Media & Podcast",
    year: "2026",
    description:
      "Expressive voice-driven motion timing and clean typographic transitions designed for podcast intros, reels, and digital broadcasts.",
    media: "./assets/motions/08-locals-talk-li.mp4",
    landscape: true,
    bg: "#141821",
    ink: "#F4F6FA",
    hasAudio: true,
  },
  {
    client: "MGNTIN",
    title: "Bold geometric monogram with crisp kinetic precision.",
    scope: "Logo Motion · Brand Identity",
    year: "2026",
    description:
      "Tight geometric choreography and sharp lockup pacing engineered to give MGNTIN a distinctive, modern brand signature on screen.",
    media: "./assets/motions/09-mgntin.mp4",
    landscape: true,
    bg: "#0F1114",
    ink: "#FFFFFF",
    hasAudio: true,
  },
  {
    client: "Mini Komopo",
    title: "Playful characterful mark animated with joyful bounce.",
    scope: "Logo Motion · Character Mark",
    year: "2026",
    description:
      "Lighthearted easing curves and charming frame-by-frame personality built to make Mini Komopo feel warm and unforgettable.",
    media: "./assets/motions/10-mini-komopo.mp4",
    landscape: true,
    bg: "#FFF6EB",
    ink: "#261B12",
    hasAudio: true,
  },
  {
    client: "Pursuit Games",
    title: "High-impact gaming studio intro engineered for momentum.",
    scope: "Logo Motion · Gaming Studio",
    year: "2026",
    description:
      "Punchy kinetic reveals and sharp motion arcs crafted for game launch screens, trailers, and esports brand presence.",
    media: "./assets/motions/11-pursuit-games.mp4",
    landscape: true,
    bg: "#120F1F",
    ink: "#E2DAFF",
    hasAudio: true,
  },
  {
    client: "Sugrd",
    title: "Sweet, vibrant brand reveal with smooth elastic rhythm.",
    scope: "Logo Motion · Lifestyle Brand",
    year: "2026",
    description:
      "Playful fluid curves and crisp final lockup pacing crafted to give Sugrd an upbeat, memorable motion identity.",
    media: "./assets/motions/12-sugrd.mp4",
    landscape: true,
    bg: "#1F1218",
    ink: "#FFD4E5",
    hasAudio: true,
  },
];

// Section 03: Apple-style Visual Showcase
export const SHOWCASE_SLIDES = [
  {
    tag: "Perspective",
    title: "Beyond the familiar",
    media: "./assets/showcase/showcase-01.jpg",
    bg: "#071824",
  },
  {
    tag: "Journey",
    title: "Timeless momentum",
    media: "./assets/showcase/showcase-02.jpg",
    bg: "#162414",
  },
  {
    tag: "Clarity",
    title: "Pure form & contrast",
    media: "./assets/showcase/showcase-03.jpg",
    bg: "#093A48",
  },
  {
    tag: "Vision",
    title: "Built for the long horizon",
    media: "./assets/showcase/showcase-04.jpg",
    bg: "#080A0D",
  },
  {
    tag: "Craft",
    title: "Depth in every detail",
    media: "./assets/showcase/showcase-05.jpg",
    bg: "#1A130C",
  },
];

// Digital Store Products (add your live Lemon Squeezy / Stripe checkoutUrl & downloadFile when ready)
export const STORE_PRODUCTS = [
  {
    id: "world-cities-calendar-2027",
    title: "2027 World Cities Calendar",
    category: "Free Digital Print",
    price: 0,
    currency: "USD",
    format: "Print-Ready PDF · 12 Illustrated World Cities",
    description:
      "A free 12-month 2027 desk calendar illustrated across iconic world destinations — New York, London, Barcelona, Paris, Dubai, Istanbul, Rome, Norway and more — ready to download and print.",
    media: "./assets/store/calendar-2027.jpg",
    bg: "#FFFFFF",
    checkoutUrl: "",
    downloadFile: "./assets/store/Calendar-2027.pdf?v=2",
  },
];
