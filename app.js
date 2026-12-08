/* =========================================================
   ZUKURA UZ SHOP — INTERACTIVE FRONTEND APPLICATION
   ========================================================= */

const CATEGORIES = [
  { id: "OZIQ OVQATLAR", label: "OZIQ OVQATLAR", icon: "🍕" },
  { id: "KITOBLAR", label: "KITOBLAR", icon: "📚" },
  { id: "PARFUMERIALAR", label: "PARFUMERIALAR", icon: "✨" },
  { id: "BOLALAR KASHALARI", label: "BOLALAR KASHALARI", icon: "🍼" },
  { id: "ISLOMIY BUYUMLAR", label: "ISLOMIY BUYUMLAR", icon: "🕌" },
  { id: "DORI DORMONLAR", label: "DORI DORMONLAR", icon: "💊" },
  { id: "SUVINERLAR", label: "SUVINERLAR", icon: "🎁" }
];

const PREFECTURES = [
  { name: "Miyagi", baseFee: 850 },
  { name: "Akita", baseFee: 950 },
  { name: "Yamagata", baseFee: 900 },
  { name: "Fukushima", baseFee: 780 },
  { name: "Ibaraki", baseFee: 650 },
  { name: "Tochigi", baseFee: 650 },
  { name: "Gunma", baseFee: 650 },
  { name: "Saitama", baseFee: 550 },
  { name: "Chiba", baseFee: 550 },
  { name: "Tokyo", baseFee: 550 },
  { name: "Kanagawa", baseFee: 600 },
  { name: "Niigata", baseFee: 750 },
  { name: "Nagano", baseFee: 750 },
  { name: "Shizuoka", baseFee: 700 },
  { name: "Aichi", baseFee: 750 },
  { name: "Osaka", baseFee: 880 },
  { name: "Kyoto", baseFee: 880 },
  { name: "Hyogo", baseFee: 900 },
  { name: "Fukuoka", baseFee: 1150 },
  { name: "Hokkaido", baseFee: 1350 }
];

function makeProductSvg(type, primary, secondary, label, sub = "") {
  if (type === "sausage") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <ellipse cx="80" cy="74" rx="28" ry="52" fill="${primary}"/>
      <ellipse cx="80" cy="74" rx="24" ry="44" fill="${secondary}" opacity="0.28"/>
      <rect x="74" y="14" width="12" height="10" rx="2" fill="#cbd5e1"/>
      <rect x="74" y="122" width="12" height="8" rx="2" fill="#cbd5e1"/>
      <rect x="57" y="52" width="46" height="36" rx="6" fill="#ffffff" opacity="0.92"/>
      <text x="80" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="9" fill="#0f172a">${label}</text>
      <text x="80" y="81" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="7" fill="#dc2626">${sub}</text>
    </svg>`;
  }
  if (type === "pahlava") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <rect x="20" y="34" width="120" height="74" rx="10" fill="${primary}"/>
      <rect x="26" y="40" width="108" height="62" rx="6" fill="${secondary}"/>
      <g fill="#f59e0b" stroke="#92400e" stroke-width="1.5">
        <polygon points="52,50 76,50 68,70 44,70"/>
        <polygon points="82,50 106,50 98,70 74,70"/>
        <polygon points="52,74 76,74 68,94 44,94"/>
        <polygon points="82,74 106,74 98,94 74,94"/>
      </g>
      <circle cx="60" cy="60" r="3" fill="#15803d"/>
      <circle cx="90" cy="60" r="3" fill="#15803d"/>
      <circle cx="60" cy="84" r="3" fill="#15803d"/>
      <circle cx="90" cy="84" r="3" fill="#15803d"/>
    </svg>`;
  }
  if (type === "box") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <rect x="34" y="16" width="92" height="108" rx="10" fill="${primary}"/>
      <rect x="42" y="24" width="76" height="44" rx="6" fill="${secondary}"/>
      <text x="80" y="48" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="13" fill="#ffffff">${label}</text>
      <text x="80" y="62" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="8" fill="#fef08a">${sub}</text>
      <rect x="46" y="78" width="68" height="34" rx="6" fill="#ffffff" opacity="0.92"/>
      <ellipse cx="80" cy="95" rx="22" ry="10" fill="${primary}" opacity="0.35"/>
    </svg>`;
  }
  if (type === "pouch") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <path d="M40,20 L120,20 L126,118 C126,123 122,126 116,126 L44,126 C38,126 34,123 34,118 Z" fill="${primary}"/>
      <rect x="40" y="20" width="80" height="12" rx="3" fill="${secondary}"/>
      <rect x="46" y="44" width="68" height="58" rx="8" fill="#ffffff"/>
      <text x="80" y="64" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="11" fill="#0f172a">${label}</text>
      <text x="80" y="78" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="8" fill="#64748b">${sub}</text>
      <ellipse cx="66" cy="92" rx="7" ry="4" fill="#d97706"/>
      <ellipse cx="80" cy="93" rx="7" ry="4" fill="#16a34a"/>
      <ellipse cx="94" cy="92" rx="7" ry="4" fill="#b45309"/>
    </svg>`;
  }
  if (type === "jar") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <rect x="52" y="18" width="56" height="16" rx="4" fill="${secondary}"/>
      <rect x="44" y="34" width="72" height="88" rx="14" fill="${primary}"/>
      <rect x="50" y="52" width="60" height="44" rx="6" fill="#ffffff"/>
      <text x="80" y="73" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="11" fill="#0f172a">${label}</text>
      <text x="80" y="87" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="8" fill="${primary}">${sub}</text>
    </svg>`;
  }
  if (type === "book") {
    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="140" fill="#ffffff"/>
      <rect x="42" y="16" width="76" height="108" rx="6" fill="${primary}"/>
      <rect x="42" y="16" width="12" height="108" rx="3" fill="${secondary}"/>
      <rect x="60" y="34" width="48" height="36" rx="4" fill="#ffffff" opacity="0.92"/>
      <text x="84" y="54" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="9" fill="#0f172a">${label}</text>
      <text x="84" y="94" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="8" fill="#fef08a">${sub}</text>
    </svg>`;
  }
  // bottle / perfume / baby
  return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
    <rect width="160" height="140" fill="#ffffff"/>
    <rect x="66" y="16" width="28" height="18" rx="4" fill="${secondary}"/>
    <rect x="48" y="34" width="64" height="88" rx="16" fill="${primary}"/>
    <rect x="56" y="54" width="48" height="40" rx="6" fill="#ffffff" opacity="0.94"/>
    <text x="80" y="74" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="10" fill="#0f172a">${label}</text>
    <text x="80" y="86" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="8" fill="#64748b">${sub}</text>
  </svg>`;
}

const PRODUCTS = [
  {
    id: 1,
    title: "Turk Mashhur Pahlavasi",
    price: 2310,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.6,
    svg: makeProductSvg("pahlava", "#d97706", "#fef3c7", "PAHLAVA", "500g")
  },
  {
    id: 2,
    title: "Halol kolbasa / sausage (mol go'shtidan) 1000gr",
    price: 1980,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 1.0,
    svg: makeProductSvg("sausage", "#991b1b", "#fca5a5", "HALOL", "1000g")
  },
  {
    id: 3,
    title: "Halol kolbasa / sausage (mol go'shtidan) 1500gr",
    price: 2890,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 1.5,
    svg: makeProductSvg("sausage", "#78350f", "#fde68a", "HALOL", "1500g")
  },
  {
    id: 4,
    title: "Halol kolbasa / sausage (maxsus) 1000gr",
    price: 1980,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: true,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 1.0,
    svg: makeProductSvg("sausage", "#451a03", "#fed7aa", "KOLBASA", "1000g")
  },
  {
    id: 5,
    title: "Sasiska 10talik",
    price: 620,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 0.5,
    svg: makeProductSvg("pouch", "#ef4444", "#b91c1c", "SASISKA", "10 dona")
  },
  {
    id: 6,
    title: "Mini Wafer Bites Mazali shokoladli",
    price: 780,
    rating: 5,
    isNew: false,
    isSale: true,
    oldPrice: 920,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.3,
    svg: makeProductSvg("box", "#f59e0b", "#78350f", "WAFER", "BITES")
  },
  {
    id: 7,
    title: "Sedra Xurmosi ramazon",
    price: 1290,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.5,
    svg: makeProductSvg("box", "#9a3412", "#c2410c", "SEDRA", "XURMO")
  },
  {
    id: 8,
    title: "Sedra Xurmosi Qizil ramazon",
    price: 1290,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.5,
    svg: makeProductSvg("box", "#b91c1c", "#7f1d1d", "SEDRA", "QIZIL")
  },
  {
    id: 9,
    title: "Xalas Xurmosi ramazon",
    price: 1990,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.8,
    svg: makeProductSvg("box", "#7c2d12", "#ea580c", "KHALAS", "DATES")
  },
  {
    id: 10,
    title: "Ermak Qurut (Qurt) - 1 kg",
    price: 980,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 1.0,
    svg: makeProductSvg("box", "#1e293b", "#475569", "ERMAK", "QURUT 1kg")
  },
  {
    id: 11,
    title: "Ermak Qurut (Qurt) - 400 g",
    price: 390,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.4,
    svg: makeProductSvg("box", "#0f172a", "#334155", "ERMAK", "QURUT 400g")
  },
  {
    id: 12,
    title: "Ermak Qurut (Qurt) - 250 g",
    price: 290,
    rating: 5,
    isNew: false,
    isSale: true,
    oldPrice: 350,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.25,
    svg: makeProductSvg("box", "#334155", "#64748b", "ERMAK", "QURUT")
  },
  {
    id: 13,
    title: "Krieshki Qamildoq Non bo'laklari",
    price: 390,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: true,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.15,
    svg: makeProductSvg("pouch", "#0284c7", "#0369a1", "KRIESHKI", "NON")
  },
  {
    id: 14,
    title: "Sabr Tuzlangan Pista (Oq) - 110 g",
    price: 670,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: true,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 0.5,
    svg: makeProductSvg("pouch", "#ca8a04", "#a16207", "SABR", "PISTA 110g")
  },
  {
    id: 15,
    title: "Sabr Tuzlangan Pista (Qizil) - 110 g",
    price: 670,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 0.5,
    svg: makeProductSvg("pouch", "#dc2626", "#991b1b", "SABR", "PISTA 110g")
  },
  {
    id: 16,
    title: "Qovurilgan Tuzli Pista 365 kun - 100 g",
    price: 460,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 0.5,
    svg: makeProductSvg("pouch", "#2563eb", "#1d4ed8", "365 KUN", "TUZLI PISTA")
  },
  {
    id: 17,
    title: "Qovurilgan Tuzsiz Pista 365 kun - 100 g",
    price: 460,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.15,
    svg: makeProductSvg("pouch", "#0ea5e9", "#0284c7", "365 KUN", "TUZSIZ")
  },
  {
    id: 18,
    title: "Biyor Oq Pista Tuzlangan - 80 g",
    price: 450,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.12,
    svg: makeProductSvg("pouch", "#16a34a", "#15803d", "BIYOR", "OQ PISTA")
  },
  {
    id: 19,
    title: "Biyor Qora Tuzlangan Pista - 80 g",
    price: 450,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "cool",
    weightKg: 0.5,
    svg: makeProductSvg("pouch", "#1e293b", "#0f172a", "BIYOR", "QORA 80g")
  },
  {
    id: 20,
    title: "Ermak Tuzlangan Oq Pista - 80 g",
    price: 450,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.12,
    svg: makeProductSvg("pouch", "#0d9488", "#0f766e", "ERMAK", "OQ PISTA")
  },
  {
    id: 21,
    title: "Poppadam Mol Go'shti",
    price: 450,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.25,
    svg: makeProductSvg("jar", "#b91c1c", "#fbbf24", "POPPADAM", "MOL GO'SHTI")
  },
  {
    id: 22,
    title: "Sirin Pistachio - 1 dona",
    price: 390,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.1,
    svg: makeProductSvg("pouch", "#eab308", "#ca8a04", "SIRIN", "PISTACHIO")
  },
  {
    id: 23,
    title: "Tic Tac (Ko'k) - 16g",
    price: 250,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.05,
    svg: makeProductSvg("box", "#0284c7", "#38bdf8", "TIC TAC", "MINT 16g")
  },
  {
    id: 24,
    title: "Tic Tac Sitrusli Mix",
    price: 250,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.05,
    svg: makeProductSvg("box", "#f97316", "#fb923c", "TIC TAC", "CITRUS")
  },
  {
    id: 25,
    title: "Bayce Ko'k Choy №95",
    price: 690,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.15,
    svg: makeProductSvg("box", "#15803d", "#22c55e", "BAYCE", "KO'K CHOY")
  },
  {
    id: 26,
    title: "Bayce Qora Choy - 85 g",
    price: 690,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.15,
    svg: makeProductSvg("box", "#1e293b", "#b91c1c", "BAYCE", "QORA 85g")
  },
  {
    id: 27,
    title: "Kinder Maxi Shokoladi",
    price: 350,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.1,
    svg: makeProductSvg("box", "#dc2626", "#f8fafc", "KINDER", "MAXI")
  },
  {
    id: 28,
    title: "Kinder Sutli Shokoladi",
    price: 350,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.1,
    svg: makeProductSvg("box", "#ea580c", "#fff7ed", "KINDER", "SUTLI")
  },
  {
    id: 29,
    title: "Albeni Shokolad - 57gr",
    price: 250,
    rating: 5,
    isNew: false,
    isSale: true,
    oldPrice: 310,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.08,
    svg: makeProductSvg("pouch", "#b91c1c", "#fbbf24", "ALBENI", "57g")
  },
  {
    id: 30,
    title: "Big Bon Rolls - 75gr",
    price: 350,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.12,
    svg: makeProductSvg("pouch", "#dc2626", "#1e293b", "BIG BON", "75g")
  },
  {
    id: 31,
    title: "Hot Lunch Pomidorlik",
    price: 300,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.12,
    svg: makeProductSvg("jar", "#ef4444", "#facc15", "HOT LUNCH", "POMIDOR")
  },
  {
    id: 32,
    title: "Hot Lunch Tovuqlik",
    price: 300,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "OZIQ OVQATLAR",
    shipType: "dry",
    weightKg: 0.12,
    svg: makeProductSvg("jar", "#f59e0b", "#fef08a", "HOT LUNCH", "TOVUQ")
  },
  // Additional categories so all Katalog tabs work seamlessly
  {
    id: 33,
    title: "O'zbekiston Tarixi va Madaniyati",
    price: 1650,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "KITOBLAR",
    shipType: "dry",
    weightKg: 0.45,
    svg: makeProductSvg("book", "#1d4ed8", "#1e3a8a", "KITOB", "O'ZBEKISTON")
  },
  {
    id: 34,
    title: "Docho Cotton - 100 g",
    price: 250,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "PARFUMERIALAR",
    shipType: "dry",
    weightKg: 0.1,
    svg: makeProductSvg("bottle", "#ec4899", "#be185d", "DOCHO", "COTTON 100g")
  },
  {
    id: 35,
    title: "Morango Cotton - 70 g",
    price: 250,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "PARFUMERIALAR",
    shipType: "dry",
    weightKg: 0.1,
    svg: makeProductSvg("bottle", "#f43f5e", "#e11d48", "MORANGO", "70g")
  },
  {
    id: 36,
    title: "Nestle Bolalar Kashasi (Sutli)",
    price: 890,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "BOLALAR KASHALARI",
    shipType: "dry",
    weightKg: 0.35,
    svg: makeProductSvg("box", "#0284c7", "#38bdf8", "KASHA", "BOLALAR")
  },
  {
    id: 37,
    title: "Joynamoz (Yumshoq baxmal)",
    price: 2400,
    rating: 5,
    isNew: true,
    isSale: true,
    oldPrice: 2800,
    soldOut: false,
    category: "ISLOMIY BUYUMLAR",
    shipType: "dry",
    weightKg: 0.65,
    svg: makeProductSvg("box", "#065f46", "#10b981", "JOYNAMOZ", "BAXMAL")
  },
  {
    id: 38,
    title: "Qora Sedana Yog'i (100% tabiiy)",
    price: 1550,
    rating: 5,
    isNew: false,
    isSale: false,
    soldOut: false,
    category: "DORI DORMONLAR",
    shipType: "dry",
    weightKg: 0.25,
    svg: makeProductSvg("bottle", "#78350f", "#d97706", "SEDANA", "YOG'I")
  },
  {
    id: 39,
    title: "Rishton Sopol Piyola To'plami",
    price: 2200,
    rating: 5,
    isNew: true,
    isSale: false,
    soldOut: false,
    category: "SUVINERLAR",
    shipType: "dry",
    weightKg: 0.55,
    svg: makeProductSvg("jar", "#0369a1", "#38bdf8", "RISHTON", "PIYOLA")
  }
];

const INFO_PAGES = {
  about: {
    title: "Biz haqimizda — Zukura Uz Shop",
    paragraphs: [
      "Zukura Uz Shop — Yaponiyada yashovchi o'zbekistonliklar va O'zbekiston mahsulotlarini sevuvchilar uchun tashkil etilgan ishonchli onlayn do'kon.",
      "Biz halol kolbasa va go'sht mahsulotlari, milliy shirinliklar, quruq mevalar, choylar, bolalar kashalari hamda islomiy buyumlarni Yaponiyaning barcha prefekturalariga tezkor yetkazib beramiz."
    ],
    boxes: [
      { title: "✅ 100% Halol va Sifatli", desc: "Barcha oziq-ovqat mahsulotlari sifat nazoratidan o'tgan." },
      { title: "🚚 Tezkor Yetkazish", desc: "Yaponiya bo'ylab 1–3 ish kunida manzilingizga yetib boradi." },
      { title: "🎁 Doimiy Aksiyalar", desc: "5,000 ¥ dan yuqori buyurtmalarda sovg'alar o'yinida ishtirok eting." }
    ]
  },
  contact: {
    title: "Bog'lanish",
    paragraphs: [
      "Buyurtma berish, mahsulotlar haqida ma'lumot olish yoki hamkorlik bo'yicha savollaringiz bo'lsa, biz bilan istalgan vaqtda bog'lanishingiz mumkin."
    ],
    boxes: [
      { title: "📱 Telegram", desc: "@zukura_uz_shop (har kuni 09:00 – 22:00)" },
      { title: "📞 Telefon", desc: "+81 70-1234-5678" },
      { title: "📍 Manzil", desc: "Saitama-ken, Saitama-shi, Urawa-ku" }
    ]
  },
  delivery: {
    title: "Yetkazib berish shartlari",
    paragraphs: [
      "Buyurtmalar mahsulot turiga qarab DRY (oddiy) va COOL (muzlatilgan / sovutilgan) kuryer xizmati orqali Yamato Transport bilan yuboriladi.",
      "10,000 Yendan yuqori barcha buyurtmalar uchun yetkazib berish mutlaqo BEPUL!"
    ],
    boxes: [
      { title: "📦 DRY Yetkazish", desc: "Quruq mahsulotlar (choy, shirinlik, kitoblar) uchun." },
      { title: "❄️ COOL Yetkazish", desc: "Kolbasa, sasiska va maxsus harorat talab qiluvchi mahsulotlar uchun." },
      { title: "🎉 Bepul Yetkazish", desc: "10,000 ¥ va undan yuqori haridlarda yetkazib berish 0 ¥." }
    ]
  }
};

// State
const state = {
  theme: localStorage.getItem("zukura_theme") || "dark",
  filter: "all", // 'all' | 'new' | 'sale'
  category: null,
  search: "",
  page: "home",
  slideIndex: 0,
  cart: [] // { id, qty }
};

// DOM Refs
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const searchInput = document.getElementById("searchInput");
const searchClearBtn = document.getElementById("searchClearBtn");
const productGrid = document.getElementById("productGrid");
const emptyProducts = document.getElementById("emptyProducts");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const katalogList = document.getElementById("katalogList");
const activeCategoryChip = document.getElementById("activeCategoryChip");
const activeCategoryText = document.getElementById("activeCategoryText");
const clearCategoryBtn = document.getElementById("clearCategoryBtn");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawerBody = document.getElementById("cartDrawerBody");
const cartTotalAmount = document.getElementById("cartTotalAmount");
const cartCountBadge = document.getElementById("cartCountBadge");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

const orderConfirmModal = document.getElementById("orderConfirmModal");
const orderForm = document.getElementById("orderForm");
const cancelOrderBtn = document.getElementById("cancelOrderBtn");
const prefectureSelect = document.getElementById("prefectureSelect");
const shippingInfoBox = document.getElementById("shippingInfoBox");
const dryWeightValue = document.getElementById("dryWeightValue");
const coolWeightValue = document.getElementById("coolWeightValue");
const shippingPriceValue = document.getElementById("shippingPriceValue");

const surpriseModal = document.getElementById("surpriseModal");
const closeSurpriseBtn = document.getElementById("closeSurpriseBtn");
const surpriseShopBtn = document.getElementById("surpriseShopBtn");
const floatingGiftBtn = document.getElementById("floatingGiftBtn");
const openGiftsPromoBtn = document.getElementById("openGiftsPromoBtn");
const mobileGiftsBtn = document.getElementById("mobileGiftsBtn");

const leftSidebar = document.getElementById("leftSidebar");
const rightSidebar = document.getElementById("rightSidebar");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileKatalogBtn = document.getElementById("mobileKatalogBtn");
const katalogCloseMobile = document.getElementById("katalogCloseMobile");
const homePageView = document.getElementById("homePageView");
const infoPageView = document.getElementById("infoPageView");
const toastContainer = document.getElementById("toastContainer");

// =========================================================
// INITIALIZATION
// =========================================================
function init() {
  applyTheme(state.theme);
  renderKatalog();
  populatePrefectures();
  renderProducts();
  renderCart();
  setupCarousel();
  bindEvents();
}

// =========================================================
// THEME
// =========================================================
function applyTheme(theme) {
  state.theme = theme;
  htmlEl.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "DARK" : "LIGHT";
  localStorage.setItem("zukura_theme", theme);
}

// =========================================================
// TOAST NOTIFICATIONS
// =========================================================
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icon = type === "success" ? "✔" : "✕";
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

// =========================================================
// CAROUSEL
// =========================================================
function setupCarousel() {
  const slides = document.querySelectorAll(".carousel-slide");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const carousel = document.getElementById("heroCarousel");

  function showSlide(index) {
    state.slideIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === state.slideIndex));
  }

  prevBtn.addEventListener("click", () => showSlide(state.slideIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(state.slideIndex + 1));

  let timer = setInterval(() => showSlide(state.slideIndex + 1), 6000);
  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", () => {
    timer = setInterval(() => showSlide(state.slideIndex + 1), 6000);
  });
}

// =========================================================
// KATALOG & PRODUCTS RENDERING
// =========================================================
function renderKatalog() {
  katalogList.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="katalog-item ${state.category === cat.id ? "active" : ""}" data-cat="${cat.id}">
        <span class="katalog-item-icon">${cat.icon}</span>
        <span>${cat.label}</span>
      </button>
    `
  ).join("");
}

function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    if (state.filter === "new" && !p.isNew) return false;
    if (state.filter === "sale" && !p.isSale) return false;
    if (state.category && p.category !== state.category) return false;
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      if (!p.title.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });
}

function renderProducts() {
  const list = getFilteredProducts();

  if (state.category) {
    activeCategoryText.textContent = state.category;
    activeCategoryChip.classList.remove("hidden");
  } else {
    activeCategoryChip.classList.add("hidden");
  }

  if (list.length === 0) {
    productGrid.innerHTML = "";
    emptyProducts.classList.remove("hidden");
    return;
  }

  emptyProducts.classList.add("hidden");
  productGrid.innerHTML = list
    .map((p) => {
      const stars = "★★★★★";
      const badgeNew = p.isNew ? `<span class="badge-new">NEW</span>` : "";
      const badgeSale = p.isSale ? `<span class="badge-sale">AKSIYA</span>` : "";
      const oldPriceHtml = p.oldPrice ? `<span class="product-price-old">¥ ${p.oldPrice}</span>` : "";
      const actionBtn = p.soldOut
        ? `<button type="button" class="btn-sold-out" disabled>Sotildi</button>`
        : `<button type="button" class="btn-add-cart" data-add-id="${p.id}">Savatchaga qo'shish</button>`;

      return `
        <article class="product-card">
          ${badgeSale}
          ${badgeNew}
          <div class="product-img-wrap" title="${p.title}">
            ${p.svg}
          </div>
          <h3 class="product-title" title="${p.title}">${p.title}</h3>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-num">${p.rating}</span>
          </div>
          <div class="product-price">¥ ${p.price}${oldPriceHtml}</div>
          ${actionBtn}
        </article>
      `;
    })
    .join("");
}

// =========================================================
// CART LOGIC
// =========================================================
function addToCart(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod || prod.soldOut) return;

  const existing = state.cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  renderCart();
  showToast(`${prod.title} savatchaga qo'shildi`, "success");
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((c) => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    renderCart();
  }
}

function removeFromCart(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  state.cart = state.cart.filter((c) => c.id !== productId);
  renderCart();
  if (prod) {
    showToast(`${prod.title} o'chirildi`, "error");
  }
}

function getCartTotals() {
  let subtotal = 0;
  let totalCount = 0;
  let dryKg = 0;
  let coolKg = 0;

  state.cart.forEach((c) => {
    const prod = PRODUCTS.find((p) => p.id === c.id);
    if (!prod) return;
    subtotal += prod.price * c.qty;
    totalCount += c.qty;
    if (prod.shipType === "cool") {
      coolKg += prod.weightKg * c.qty;
    } else {
      dryKg += prod.weightKg * c.qty;
    }
  });

  return { subtotal, totalCount, dryKg, coolKg };
}

function renderCart() {
  const { subtotal, totalCount } = getCartTotals();

  if (totalCount > 0) {
    cartCountBadge.textContent = totalCount;
    cartCountBadge.classList.remove("hidden");
    clearCartBtn.classList.remove("hidden");
  } else {
    cartCountBadge.classList.add("hidden");
    clearCartBtn.classList.add("hidden");
  }

  cartTotalAmount.textContent = `¥ ${subtotal.toFixed(2)}`;

  if (state.cart.length === 0) {
    cartDrawerBody.innerHTML = `
      <div class="cart-empty-state">
        <div class="cart-empty-emoji">😔</div>
        <h3>Savat bo'sh</h3>
        <p>Iltimos savatchaga mahsulot kiriting</p>
      </div>
    `;
    return;
  }

  cartDrawerBody.innerHTML = state.cart
    .map((c) => {
      const prod = PRODUCTS.find((p) => p.id === c.id);
      if (!prod) return "";
      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${prod.svg}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${prod.title}</div>
            <div class="cart-item-price">¥ ${prod.price}</div>
            <div class="cart-qty-row">
              <button type="button" class="qty-btn" data-qty-id="${prod.id}" data-delta="-1" aria-label="Kamaytirish">-</button>
              <span class="qty-val">${c.qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${prod.id}" data-delta="1" aria-label="Ko'paytirish">+</button>
            </div>
            <button type="button" class="btn-remove-item" data-remove-id="${prod.id}">Yo'q qilish</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.classList.remove("hidden");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.classList.add("hidden");
}

// =========================================================
// ORDER MODAL & SHIPPING CALCULATOR
// =========================================================
function populatePrefectures() {
  PREFECTURES.forEach((pref) => {
    const opt = document.createElement("option");
    opt.value = pref.name;
    opt.textContent = pref.name;
    prefectureSelect.appendChild(opt);
  });
}

function updateShippingPreview() {
  const selectedName = prefectureSelect.value;
  if (!selectedName) {
    shippingInfoBox.classList.add("hidden");
    return;
  }
  const pref = PREFECTURES.find((p) => p.name === selectedName);
  const { subtotal, dryKg, coolKg } = getCartTotals();

  dryWeightValue.textContent = `${dryKg.toFixed(2)} kg`;
  coolWeightValue.textContent = `${coolKg.toFixed(2)} kg`;

  if (subtotal >= 10000) {
    shippingPriceValue.textContent = "¥0 (BEPUL)";
  } else {
    const weightExtra = Math.max(0, Math.ceil((dryKg + coolKg - 1) / 2)) * 150;
    const totalFee = (pref ? pref.baseFee : 550) + weightExtra;
    shippingPriceValue.textContent = `¥${totalFee}`;
  }

  shippingInfoBox.classList.remove("hidden");
}

function openOrderModal() {
  if (state.cart.length === 0) {
    showToast("Iltimos avval savatchaga mahsulot qo'shing", "error");
    return;
  }
  updateShippingPreview();
  orderConfirmModal.classList.remove("hidden");
  orderConfirmModal.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  orderConfirmModal.classList.add("hidden");
  orderConfirmModal.setAttribute("aria-hidden", "true");
  clearFormErrors();
}

function clearFormErrors() {
  ["errName", "errTelegram", "errPhone", "errPrefecture", "errAddress"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });
}

function handleOrderSubmit(e) {
  e.preventDefault();
  clearFormErrors();

  const name = document.getElementById("customerName").value.trim();
  const telegram = document.getElementById("telegramUsername").value.trim();
  const phone = document.getElementById("phoneNumber").value.trim();
  const pref = prefectureSelect.value;
  const address = document.getElementById("fullAddress").value.trim();

  let valid = true;
  if (!name) {
    document.getElementById("errName").textContent = "Ismingizni kiriting";
    valid = false;
  }
  if (!telegram || !telegram.startsWith("@")) {
    document.getElementById("errTelegram").textContent = "Telegram nomini @ bilan kiriting";
    valid = false;
  }
  if (!phone || phone.length < 8) {
    document.getElementById("errPhone").textContent = "To'g'ri telefon raqam kiriting";
    valid = false;
  }
  if (!pref) {
    document.getElementById("errPrefecture").textContent = "Prefekturani tanlang";
    valid = false;
  }
  if (!address) {
    document.getElementById("errAddress").textContent = "To'liq manzilni kiriting";
    valid = false;
  }

  if (!valid) return;

  state.cart = [];
  renderCart();
  orderForm.reset();
  shippingInfoBox.classList.add("hidden");
  closeOrderModal();
  closeCart();
  showToast("Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada bog'lanamiz.", "success");
}

// =========================================================
// PAGE NAVIGATION
// =========================================================
function navigateTo(page) {
  state.page = page;
  document.querySelectorAll(".side-nav-item, .mobile-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  leftSidebar.classList.remove("mobile-open");

  if (page === "home") {
    homePageView.classList.remove("hidden");
    infoPageView.classList.add("hidden");
  } else {
    const info = INFO_PAGES[page];
    homePageView.classList.add("hidden");
    infoPageView.classList.remove("hidden");
    infoPageView.innerHTML = `
      <div class="info-card">
        <h2>${info.title}</h2>
        ${info.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        <div class="info-grid">
          ${info.boxes
            .map(
              (b) => `
            <div class="info-box">
              <h4>${b.title}</h4>
              <p>${b.desc}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// EVENT BINDINGS
// =========================================================
function bindEvents() {
  themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    searchClearBtn.classList.toggle("hidden", !state.search);
    if (state.page !== "home") navigateTo("home");
    renderProducts();
  });

  searchClearBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    searchClearBtn.classList.add("hidden");
    renderProducts();
  });

  // Filter Pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.filter = pill.dataset.filter;
      renderProducts();
    });
  });

  // Katalog Category Click
  katalogList.addEventListener("click", (e) => {
    const btn = e.target.closest(".katalog-item");
    if (!btn) return;
    const cat = btn.dataset.cat;
    state.category = state.category === cat ? null : cat;
    if (state.page !== "home") navigateTo("home");
    renderKatalog();
    renderProducts();
    rightSidebar.classList.remove("mobile-open");
  });

  clearCategoryBtn.addEventListener("click", () => {
    state.category = null;
    renderKatalog();
    renderProducts();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.filter = "all";
    state.category = null;
    state.search = "";
    searchInput.value = "";
    searchClearBtn.classList.add("hidden");
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === "all");
    });
    renderKatalog();
    renderProducts();
  });

  // Product Grid Add to Cart
  productGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addId));
    }
  });

  // Cart Drawer
  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  cartDrawerBody.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.qtyId), Number(qtyBtn.dataset.delta));
      return;
    }
    const remBtn = e.target.closest("[data-remove-id]");
    if (remBtn) {
      removeFromCart(Number(remBtn.dataset.removeId));
    }
  });

  clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    renderCart();
    showToast("Savat tozalandi", "error");
  });

  // Order Modal
  checkoutBtn.addEventListener("click", openOrderModal);
  cancelOrderBtn.addEventListener("click", closeOrderModal);
  orderConfirmModal.addEventListener("click", (e) => {
    if (e.target === orderConfirmModal) closeOrderModal();
  });
  prefectureSelect.addEventListener("change", updateShippingPreview);
  orderForm.addEventListener("submit", handleOrderSubmit);

  // Surprise Modal
  function openSurprise() {
    surpriseModal.classList.remove("hidden");
    surpriseModal.setAttribute("aria-hidden", "false");
  }
  function closeSurprise() {
    surpriseModal.classList.add("hidden");
    surpriseModal.setAttribute("aria-hidden", "true");
  }
  floatingGiftBtn.addEventListener("click", openSurprise);
  openGiftsPromoBtn.addEventListener("click", openSurprise);
  mobileGiftsBtn.addEventListener("click", openSurprise);
  closeSurpriseBtn.addEventListener("click", closeSurprise);
  surpriseShopBtn.addEventListener("click", closeSurprise);
  surpriseModal.addEventListener("click", (e) => {
    if (e.target === surpriseModal) closeSurprise();
  });

  // Navigation (Desktop & Mobile)
  document.querySelectorAll(".side-nav-item, .mobile-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
  });

  document.getElementById("brandLogoBtn").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("home");
  });

  mobileMenuBtn.addEventListener("click", () => {
    leftSidebar.classList.toggle("mobile-open");
  });

  mobileKatalogBtn.addEventListener("click", () => {
    rightSidebar.classList.add("mobile-open");
  });

  katalogCloseMobile.addEventListener("click", () => {
    rightSidebar.classList.remove("mobile-open");
  });

  rightSidebar.addEventListener("click", (e) => {
    if (e.target === rightSidebar) rightSidebar.classList.remove("mobile-open");
  });
}

document.addEventListener("DOMContentLoaded", init);
