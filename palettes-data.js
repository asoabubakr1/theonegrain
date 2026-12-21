/**
 * One Grain — Curated 5-Tone Brand Color Palettes Library
 * Each palette contains 5 harmonious tones (hex + name) + category + mood tags.
 * Recommended text color (with WCAG contrast) is calculated automatically in app.js.
 */
export const PALETTE_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "green", label: "Green" },
  { id: "blue", label: "Blue" },
  { id: "red", label: "Red" },
  { id: "warm", label: "Gold & Warm" },
  { id: "purple", label: "Purple" },
  { id: "pink", label: "Pink" },
  { id: "earth", label: "Earth & Neutral" },
  { id: "dark", label: "Dark & Luxury" },
  { id: "pastel", label: "Pastel" },
  { id: "vibrant", label: "Vibrant" },
];

export const BRAND_PALETTES = [
  // GREEN
  {
    id: "one-grain-botanical",
    name: "Botanical Signal",
    category: "green",
    tags: "studio eco fresh modern lime pine",
    colors: ["#163300", "#2E5E14", "#92FF5F", "#D9F9C6", "#F6F7F2"],
  },
  {
    id: "emerald-atelier",
    name: "Emerald Atelier",
    category: "green",
    tags: "luxury finance nature forest mint",
    colors: ["#06281E", "#0F513D", "#258565", "#A7E2CC", "#F2FAF7"],
  },
  {
    id: "olive-grove",
    name: "Olive Grove",
    category: "green",
    tags: "organic food skincare calm sage",
    colors: ["#262E19", "#4B5932", "#7E8F56", "#C8D3AD", "#F7F8F2"],
  },
  {
    id: "matcha-studio",
    name: "Matcha Cream",
    category: "green",
    tags: "cafe wellness tea soft minimal",
    colors: ["#233320", "#4F7046", "#8CB37D", "#D6E8CE", "#FAFBF7"],
  },

  // BLUE
  {
    id: "nordic-fjord",
    name: "Nordic Fjord",
    category: "blue",
    tags: "tech clean corporate trust navy sky",
    colors: ["#0B1E38", "#164273", "#2E78C7", "#A9CEF4", "#F2F7FD"],
  },
  {
    id: "arctic-cloud",
    name: "Arctic Cloud",
    category: "blue",
    tags: "saas app fresh cyan playful",
    colors: ["#063852", "#0CA7D8", "#5FD2F5", "#D9F3FC", "#FFFFFF"],
  },
  {
    id: "cobalt-signal",
    name: "Cobalt Signal",
    category: "blue",
    tags: "fintech digital bold electric",
    colors: ["#09122C", "#1335A3", "#2563EB", "#93C5FD", "#F5F8FF"],
  },
  {
    id: "mediterranean-tide",
    name: "Aegean Tide",
    category: "blue",
    tags: "travel hospitality ocean teal",
    colors: ["#082A36", "#0F5C73", "#1E96B5", "#9EDCEB", "#F3FAFC"],
  },

  // RED
  {
    id: "crimson-clinical",
    name: "Crimson Care",
    category: "red",
    tags: "medical health bold swiss red",
    colors: ["#6E0D14", "#B81D24", "#EA3424", "#FAD2CE", "#FFF6F5"],
  },
  {
    id: "velvet-bordeaux",
    name: "Velvet Bordeaux",
    category: "red",
    tags: "wine fashion luxury editorial burgundy",
    colors: ["#2B0810", "#5E1023", "#9E203E", "#E5A5B4", "#FDF5F7"],
  },
  {
    id: "terracotta-flame",
    name: "Terracotta Flame",
    category: "red",
    tags: "architecture ceramic restaurant warm",
    colors: ["#3D140D", "#8F2D1E", "#D14E34", "#F2B8A9", "#FDF6F4"],
  },
  {
    id: "coral-pulse",
    name: "Coral Pulse",
    category: "red",
    tags: "lifestyle beauty creative bright",
    colors: ["#4A1016", "#B8293D", "#FF5A6E", "#FFC2C9", "#FFF7F8"],
  },

  // GOLD & WARM
  {
    id: "amber-heritage",
    name: "Amber Heritage",
    category: "warm",
    tags: "media gold bold charcoal luxury",
    colors: ["#1A1815", "#5C4312", "#D98A00", "#FFB100", "#FFF8E6"],
  },
  {
    id: "saffron-sun",
    name: "Saffron Sun",
    category: "warm",
    tags: "energy restaurant spice creative orange",
    colors: ["#3B1A06", "#9E470E", "#EB7A1C", "#FFD19E", "#FFF9F2"],
  },
  {
    id: "champagne-maison",
    name: "Champagne Maison",
    category: "warm",
    tags: "jewelry bridal perfume gold beige",
    colors: ["#241C14", "#6B563A", "#C4A767", "#EDE6D6", "#FAF8F3"],
  },
  {
    id: "honey-citrus",
    name: "Honey Citrus",
    category: "warm",
    tags: "bakery joyful summer yellow",
    colors: ["#332404", "#996B08", "#F2B705", "#FCE694", "#FFFDF2"],
  },

  // PURPLE
  {
    id: "blackberry-ritual",
    name: "Blackberry Ritual",
    category: "purple",
    tags: "perfume luxury plum gold boutique",
    colors: ["#2E001C", "#540033", "#8F2963", "#C4A767", "#F5EFE6"],
  },
  {
    id: "twilight-iris",
    name: "Twilight Iris",
    category: "purple",
    tags: "ai tech creative modern violet",
    colors: ["#1A1038", "#3F268A", "#6F4CE6", "#C8BAFA", "#F8F6FF"],
  },
  {
    id: "dusty-lavender",
    name: "Dusty Lavender",
    category: "purple",
    tags: "beauty spa calm editorial lilac",
    colors: ["#322645", "#5E4B7A", "#9C84B8", "#DED2ED", "#FAF8FC"],
  },
  {
    id: "royal-amethyst",
    name: "Royal Amethyst",
    category: "purple",
    tags: "fashion premium bold indigo",
    colors: ["#140A2E", "#3B1878", "#7A3CE8", "#D0B8FC", "#F9F5FF"],
  },

  // PINK
  {
    id: "rose-atelier",
    name: "Rose Atelier",
    category: "pink",
    tags: "cosmetics skincare feminine editorial",
    colors: ["#471226", "#9E335B", "#E06C95", "#F9C7D8", "#FFF7FA"],
  },
  {
    id: "blush-clay",
    name: "Blush Clay",
    category: "pink",
    tags: "fashion boutique ceramic warm nude",
    colors: ["#3D1F21", "#8A4A4F", "#CF888D", "#F0D1D3", "#FCF7F7"],
  },
  {
    id: "magenta-pop",
    name: "Magenta Pop",
    category: "pink",
    tags: "music youth media energetic",
    colors: ["#2E0520", "#8A0E5B", "#E61C93", "#FCA8D9", "#FFF5FB"],
  },

  // EARTH & NEUTRAL
  {
    id: "espresso-linen",
    name: "Espresso & Linen",
    category: "earth",
    tags: "coffee hospitality interior bedding warm",
    colors: ["#261F1A", "#57483D", "#A89984", "#E6DDD1", "#F9F6F2"],
  },
  {
    id: "sandstone-minimal",
    name: "Sandstone Minimal",
    category: "earth",
    tags: "architecture real estate calm beige",
    colors: ["#2B2620", "#695E50", "#B5A591", "#E5DDD2", "#FAF8F5"],
  },
  {
    id: "swiss-monochrome",
    name: "Swiss Monochrome",
    category: "earth",
    tags: "minimal editorial gallery black white",
    colors: ["#0D0D0F", "#38383D", "#787880", "#D1D1D6", "#F5F5F7"],
  },
  {
    id: "cocoa-roast",
    name: "Cocoa Roast",
    category: "earth",
    tags: "coffee chocolate bakery artisan",
    colors: ["#1F120A", "#4F2C18", "#965A34", "#D9B391", "#FAF4EE"],
  },

  // DARK & LUXURY
  {
    id: "obsidian-gold",
    name: "Obsidian & Gold",
    category: "dark",
    tags: "watches jewelry vip luxury premium",
    colors: ["#0A0A0C", "#1C1C21", "#B89348", "#E6CFA0", "#F7F4EC"],
  },
  {
    id: "midnight-slate",
    name: "Midnight Slate",
    category: "dark",
    tags: "stationery law architecture executive",
    colors: ["#0B1622", "#1C324A", "#4A6B8A", "#B8CEE0", "#F2F6FA"],
  },
  {
    id: "carbon-neon",
    name: "Carbon & Volt",
    category: "dark",
    tags: "fitness sports nutrition gaming bold",
    colors: ["#090D0B", "#182920", "#2A573D", "#92FF5F", "#F2F7F4"],
  },
  {
    id: "noir-crimson",
    name: "Noir Crimson",
    category: "dark",
    tags: "automotive cinema bold luxury",
    colors: ["#0D0A0B", "#26161A", "#8C1928", "#D93848", "#F7F2F3"],
  },

  // PASTEL
  {
    id: "pastel-sorbet",
    name: "Pastel Sorbet",
    category: "pastel",
    tags: "kids ice cream playful soft spring",
    colors: ["#382B47", "#A890D3", "#F5B8C6", "#FCE3B4", "#E6F5EC"],
  },
  {
    id: "morning-mist",
    name: "Morning Mist",
    category: "pastel",
    tags: "wellness yoga calm clean airy",
    colors: ["#23383B", "#6B9CA3", "#B4D6DB", "#E8F2EE", "#FAFBF9"],
  },
  {
    id: "peach-cream",
    name: "Peach & Cream",
    category: "pastel",
    tags: "beauty lifestyle bakery warm soft",
    colors: ["#47281F", "#C46D56", "#F2A98E", "#FAD9C8", "#FFF8F5"],
  },

  // VIBRANT
  {
    id: "sunset-studio",
    name: "Sunset Studio",
    category: "vibrant",
    tags: "festival creative bold gradient",
    colors: ["#1C1033", "#8A1C59", "#E83F5B", "#FF9A3C", "#FFF4E6"],
  },
  {
    id: "electric-prism",
    name: "Electric Prism",
    category: "vibrant",
    tags: "startup app web3 modern energetic",
    colors: ["#0A0F2C", "#1D4ED8", "#06B6D4", "#A3E635", "#F8FAFC"],
  },

  // MORE GREEN
  {
    id: "jade-sanctuary",
    name: "Jade Sanctuary",
    category: "green",
    tags: "spa skincare holistic luxury teal green",
    colors: ["#0A2622", "#16594E", "#2D9B85", "#9EE0D1", "#F2FBF9"],
  },
  {
    id: "pine-meadow",
    name: "Pine Meadow",
    category: "green",
    tags: "outdoor camping eco natural fresh",
    colors: ["#142416", "#2B4F30", "#598C5E", "#B6D9B8", "#F4FAF4"],
  },
  {
    id: "pistachio-atelier",
    name: "Pistachio Atelier",
    category: "green",
    tags: "gelato bakery modern soft green",
    colors: ["#263824", "#577D52", "#97C28F", "#D9EED4", "#F9FCF8"],
  },
  {
    id: "cypress-gold",
    name: "Cypress & Gold",
    category: "green",
    tags: "estate hotel luxury heritage green",
    colors: ["#0E241C", "#1F4738", "#486E5C", "#C9A86A", "#F6F3EB"],
  },

  // MORE BLUE
  {
    id: "sapphire-studio",
    name: "Sapphire Studio",
    category: "blue",
    tags: "finance banking trust deep blue",
    colors: ["#071330", "#112D6E", "#2457C5", "#9BB8F7", "#F3F6FE"],
  },
  {
    id: "glacier-minimal",
    name: "Glacier Minimal",
    category: "blue",
    tags: "medical clinic clean ice blue",
    colors: ["#102A3A", "#2A5B78", "#649BB8", "#C8E1EE", "#F6FAFC"],
  },
  {
    id: "cerulean-wave",
    name: "Cerulean Wave",
    category: "blue",
    tags: "marine travel summer coastal",
    colors: ["#052640", "#0C5A8A", "#1C96D6", "#98D7F7", "#F2FAFE"],
  },
  {
    id: "indigo-ink",
    name: "Indigo Ink",
    category: "blue",
    tags: "publishing editorial software dark blue",
    colors: ["#0D1029", "#212966", "#4452B8", "#A8B2F0", "#F5F6FE"],
  },

  // MORE RED
  {
    id: "scarlet-press",
    name: "Scarlet Press",
    category: "red",
    tags: "editorial magazine bold swiss",
    colors: ["#38060A", "#8C111B", "#DB2736", "#F7A6AD", "#FFF5F6"],
  },
  {
    id: "rust-atelier",
    name: "Rust Atelier",
    category: "red",
    tags: "pottery studio autumn leather warm",
    colors: ["#33120B", "#7A2E1D", "#BF5339", "#E8B0A0", "#FCF5F2"],
  },
  {
    id: "cherry-velvet",
    name: "Cherry Velvet",
    category: "red",
    tags: "patisserie beauty luxury deep red",
    colors: ["#2E0510", "#730F29", "#BA2248", "#F0A8BA", "#FFF5F8"],
  },
  {
    id: "vermilion-spark",
    name: "Vermilion Spark",
    category: "red",
    tags: "sports streetwear energy red orange",
    colors: ["#380B05", "#9E2211", "#F24427", "#FFB5A8", "#FFF7F5"],
  },

  // MORE GOLD & WARM
  {
    id: "marigold-glow",
    name: "Marigold Glow",
    category: "warm",
    tags: "food creative sunny warm yellow",
    colors: ["#362103", "#8F590B", "#E89A1C", "#FCD78D", "#FFFBF2"],
  },
  {
    id: "copper-craft",
    name: "Copper Craft",
    category: "warm",
    tags: "coffee roastery metal artisan warm",
    colors: ["#26130A", "#69361E", "#B8663D", "#E8BDA6", "#FBF6F2"],
  },
  {
    id: "ochre-desert",
    name: "Ochre Desert",
    category: "warm",
    tags: "architecture travel sand warm",
    colors: ["#2E2110", "#785729", "#C4954D", "#EAD5AE", "#FBF8F2"],
  },
  {
    id: "tangerine-pop",
    name: "Tangerine Pop",
    category: "warm",
    tags: "beverage youth fresh orange",
    colors: ["#3D1704", "#A8410C", "#FF6B1A", "#FFC29E", "#FFF8F2"],
  },

  // MORE PURPLE
  {
    id: "plum-couture",
    name: "Plum Couture",
    category: "purple",
    tags: "fashion fragrance luxury dark plum",
    colors: ["#21081F", "#541850", "#8F3688", "#D9A7D5", "#FBF5FB"],
  },
  {
    id: "orchid-mist",
    name: "Orchid Mist",
    category: "purple",
    tags: "beauty cosmetics floral modern",
    colors: ["#2B1233", "#6B2E80", "#AE5EC9", "#E3BEF0", "#FCF7FE"],
  },
  {
    id: "cosmic-violet",
    name: "Cosmic Violet",
    category: "purple",
    tags: "music ai gaming futuristic",
    colors: ["#0F0824", "#2D186E", "#5B34D6", "#B7A3FA", "#F6F4FF"],
  },
  {
    id: "fig-editorial",
    name: "Fig Editorial",
    category: "purple",
    tags: "restaurant wine gourmet muted purple",
    colors: ["#261621", "#59354D", "#946283", "#D6BDCE", "#FAF6F9"],
  },

  // MORE PINK
  {
    id: "sakura-silk",
    name: "Sakura Silk",
    category: "pink",
    tags: "bridal tea floral delicate pink",
    colors: ["#421827", "#9E4665", "#E88AA9", "#FAD4E1", "#FFF8FA"],
  },
  {
    id: "flamingo-coral",
    name: "Flamingo Coral",
    category: "pink",
    tags: "summer resort fashion playful",
    colors: ["#47111F", "#B02E4F", "#F76385", "#FFC2D0", "#FFF6F8"],
  },
  {
    id: "mauve-minimal",
    name: "Mauve Minimal",
    category: "pink",
    tags: "skincare studio calm muted rose",
    colors: ["#331D24", "#754857", "#B88495", "#E8CFD7", "#FBF7F9"],
  },

  // MORE EARTH & NEUTRAL
  {
    id: "travertine-stone",
    name: "Travertine Stone",
    category: "earth",
    tags: "interior architecture luxury neutral",
    colors: ["#24201C", "#5E554B", "#9E9284", "#DDD5CA", "#F9F7F4"],
  },
  {
    id: "walnut-paper",
    name: "Walnut & Paper",
    category: "earth",
    tags: "furniture craft studio warm brown",
    colors: ["#211710", "#593E2B", "#997254", "#DBC3AE", "#FAF6F2"],
  },
  {
    id: "ash-concrete",
    name: "Ash & Concrete",
    category: "earth",
    tags: "industrial brutalist architecture grey",
    colors: ["#141517", "#3D4045", "#7B808A", "#CFD3DA", "#F5F6F8"],
  },
  {
    id: "linen-sage",
    name: "Linen & Sage",
    category: "earth",
    tags: "organic homeware calm minimalist",
    colors: ["#232924", "#556157", "#95A396", "#D9E0D9", "#F7F9F7"],
  },

  // MORE DARK & LUXURY
  {
    id: "velvet-emerald",
    name: "Velvet Emerald",
    category: "dark",
    tags: "jewelry hotel vip dark green gold",
    colors: ["#051410", "#0C3027", "#1A5949", "#D4B16A", "#F6F2E9"],
  },
  {
    id: "graphite-cobalt",
    name: "Graphite & Cobalt",
    category: "dark",
    tags: "tech hardware pro sleek dark",
    colors: ["#0B0C10", "#1F2229", "#3B82F6", "#93C5FD", "#F4F6FA"],
  },
  {
    id: "bronze-nocturne",
    name: "Bronze Nocturne",
    category: "dark",
    tags: "restaurant bar lounge luxury",
    colors: ["#0E0B09", "#29201A", "#8F643E", "#D9B38C", "#F8F3ED"],
  },
  {
    id: "onyx-silver",
    name: "Onyx & Silver",
    category: "dark",
    tags: "automotive watches minimal monochrome",
    colors: ["#08080A", "#1E1E24", "#5E5E6B", "#C7C7D1", "#F5F5F7"],
  },

  // MORE PASTEL
  {
    id: "lavender-mint",
    name: "Lavender Mint",
    category: "pastel",
    tags: "app wellness gentle spring pastel",
    colors: ["#2B2640", "#9E95D9", "#D8D2FA", "#C9F0E2", "#F7FAF9"],
  },
  {
    id: "butter-sky",
    name: "Butter & Sky",
    category: "pastel",
    tags: "kids bakery joyful soft blue yellow",
    colors: ["#1E3347", "#7DB4DE", "#CFE7FA", "#FCEB9E", "#FFFDF2"],
  },
  {
    id: "cotton-candy",
    name: "Cotton Cloud",
    category: "pastel",
    tags: "sweet playful lifestyle pink blue",
    colors: ["#3B2438", "#E39CC5", "#FAD7EB", "#CBE8FA", "#F7FBFF"],
  },

  // MORE VIBRANT
  {
    id: "tropical-punch",
    name: "Tropical Punch",
    category: "vibrant",
    tags: "juice festival bold teal coral",
    colors: ["#082B2E", "#0E8A8F", "#FF5E5B", "#FFCB47", "#FFF9EB"],
  },
  {
    id: "acid-studio",
    name: "Acid Studio",
    category: "vibrant",
    tags: "streetwear agency bold neon purple lime",
    colors: ["#120924", "#5B21B6", "#EC4899", "#A3FF4D", "#F8FAF5"],
  },
];
