/* Kingshop storefront — static frontend, no database, no customer accounts. */
const TELEGRAM_USERNAME = "KingShopSupportir";
const CART_STORAGE_KEY = "kingshop_cart_v1";

// The first four prices were supplied by the store owner.
// Other listed prices use the visible current homepage price on Gamerenter + 150,000 toman.
// Sold-out / unpriced listings are intentionally not included.
const rawProducts = [
  // Kingshop custom products
  ["Fortnite Crew Pack", 899000, "fortnite", "فورتنایت و بتلفیلد", "Fortnite", "pass", "👑", true],
  ["Fortnite Battle Pass", 1698000, "fortnite", "فورتنایت و بتلفیلد", "Fortnite", "pass", "🎟️", true],
  ["Battlefield 6 Battle Pass", 3300000, "fortnite", "فورتنایت و بتلفیلد", "Battlefield 6", "pass", "🛡️", true],
  ["Battlefield 6 — 1,100 Coins", 3300000, "fortnite", "فورتنایت و بتلفیلد", "Battlefield 6", "card", "🪙", true],

  // Featured games shown on Gamerenter homepage (displayed price + 150,000 toman)
  ["Bodycam", 6752000, "games", "بازی‌های کامپیوتری", "Steam", "game", "🎮", false, true],
  ["Forza Horizon 6", 9912000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🏎️", false, true],
  ["EA SPORTS FC 27", 13249000, "games", "بازی‌های کامپیوتری", "PS5 / PS4", "game", "⚽", false, true],
  ["EA SPORTS FC 27", 12236000, "games", "بازی‌های کامپیوتری", "Steam", "game", "⚽", false, true],

  // Console games shown on Gamerenter homepage
  ["God of War", 3935000, "games", "بازی‌های کامپیوتری", "PS4", "game", "⚔️"],
  ["Spider-Man: Miles Morales", 5549000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🕷️"],
  ["Resident Evil 7: Biohazard", 4149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🧩"],
  ["Pac-Man Museum", 6149000, "games", "بازی‌های کامپیوتری", "Nintendo Switch", "game", "🟡"],
  ["Crash Team Racing Nitro-Fueled", 6149000, "games", "بازی‌های کامپیوتری", "Nintendo Switch", "game", "🏁"],
  ["Hades", 6149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🔥"],
  ["Uncharted 4", 4149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🧭"],
  ["Assassin's Creed Mirage", 6149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🗡️"],
  ["Prince of Persia: The Lost Crown", 6149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "👑"],
  ["SpongeBob SquarePants: Battle for Bikini Bottom", 5649000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🧽"],
  ["Dying Light 2", 6149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🌆"],
  ["Mortal Kombat 11", 6149000, "games", "بازی‌های کامپیوتری", "Nintendo Switch", "game", "🥋"],
  ["Cyberpunk 2077", 5649000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🌃"],
  ["Avatar: Frontiers of Pandora", 6149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🌌"],
  ["Mario + Rabbids Kingdom Battle", 6049000, "games", "بازی‌های کامپیوتری", "Nintendo Switch", "game", "🍄"],
  ["Call of Duty: Vanguard", 5149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🎯"],
  ["Vikings: Wolves of Midgard", 5149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🪓"],
  ["Sonic x Shadow Generations", 5849000, "games", "بازی‌های کامپیوتری", "PS5", "game", "💨"],
  ["Naruto Shippuden: Ultimate Ninja Storm 4", 5149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🍥"],
  ["Dead Island 2", 5649000, "games", "بازی‌های کامپیوتری", "Xbox One / Series X", "game", "🏝️"],
  ["Skull and Bones", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "☠️"],
  ["Minecraft Legends Deluxe Edition", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🧱"],
  ["Wild Hearts", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🌿"],
  ["Suicide Squad: Kill the Justice League", 4949000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🦸"],
  ["Gotham Knights", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🦇"],
  ["Crash Team Rumble", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "💥"],
  ["Stray", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🐈"],
  ["Marvel's Guardians of the Galaxy", 5149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🚀"],
  ["Sifu", 5149000, "games", "بازی‌های کامپیوتری", "PS4", "game", "🥋"],
  ["UFC 4", 5349000, "games", "بازی‌های کامپیوتری", "Xbox One / Series X", "game", "🥊"],
  ["Back 4 Blood", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🧟"],
  ["Life is Strange: True Colors", 5149000, "games", "بازی‌های کامپیوتری", "PS5", "game", "🌈"],

  // Xbox titles shown on Gamerenter homepage
  ["LIMBO", 749000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "⚫"],
  ["Football Manager 27", 10996000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "⚽"],
  ["Metro 2039 (Pre-Order)", 12190000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🚇"],
  ["Metro 2033 Redux", 849000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🚇"],
  ["Alan Wake's American Nightmare", 749000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🔦"],
  ["FINAL FANTASY VII REVELATION (Pre-Order)", 27949000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "✨"],
  ["Stranger Than Heaven (Pre-Order)", 28083000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🌙"],
  ["Rayman Legends Retold", 11829000, "games", "بازی‌های کامپیوتری", "Xbox", "game", "🎨"],

  // Steam titles shown on Gamerenter homepage
  ["Metro 2039 (Pre-Order)", 19076000, "games", "بازی‌های کامپیوتری", "Steam", "game", "🚇"],
  ["FINAL FANTASY VII REVELATION (Pre-Order)", 21590000, "games", "بازی‌های کامپیوتری", "Steam", "game", "✨"],
  ["Stranger Than Heaven (Pre-Order)", 24563000, "games", "بازی‌های کامپیوتری", "Steam", "game", "🌙"],
  ["Rehaunted", 1864000, "games", "بازی‌های کامپیوتری", "Steam", "game", "👻"],
  ["Rayman Legends Retold", 11536000, "games", "بازی‌های کامپیوتری", "Steam", "game", "🎨"],
  ["Paralives", 16110000, "games", "بازی‌های کامپیوتری", "Steam", "game", "🏡"],
  ["Persona 4 Revival (Pre-Order)", 28083000, "games", "بازی‌های کامپیوتری", "Steam", "game", "☀️"],

  // Board games listed on Gamerenter homepage
  ["Q.Bitz", 849000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🧩"],
  ["واکنش", 749000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "⚡"],
  ["چهار در خط", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🔴"],
  ["UNLOCK! Escape Adventures", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🗝️"],
  ["7Wonders", 1849000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🏛️"],
  ["Wednesday: مخلوقات عجیب و طلسم‌شدگان", 439000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🦇"],
  ["Tangram", 279000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🔷"],
  ["UNO All Wild", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🃏"],
  ["UNO Flex", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🃏"],
  ["Forest Sky", 299000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🌲"],
  ["Tussie Mussie", 299000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🌷"],
  ["TIDES OF TIME", 409000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "⌛"],
  ["Gangsters Dilemma", 849000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🕵️"],
  ["METRO X", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🚇"],
  ["MicroMacro: دست‌های پنهان", 449000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🔎"],
  ["نیکیماک", 399000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🎲"],
  ["Vampire: Story of a Coup", 399000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🧛"],
  ["Dvonn", 649000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "⚪"],
  ["Yahtzee", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🎲"],
  ["Mafia: The Party Game", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🕶️"],
  ["Quoridor", 499000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🧱"],
  ["نامیرا (Namira)", 949000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🧿"],
  ["BEASTY BAR 3: Born to Be Wild", 449000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🐾"],
  ["NOX", 399000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🌑"],
  ["HOAX", 449000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🎭"],
  ["Master Potter", 1449000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🏺"],
  ["دیوان", 349000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🎴"],
  ["Mission: Red Planet", 2449000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🪐"],
  ["Minecraft: Builders & Biomes", 1549000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🧱"],
  ["Cluedo", 949000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🔍"],
  ["تن به تن", 649000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "🥊"],
  ["کاپوچین", 999000, "boardgames", "بردگیم و سرگرمی", "Board Game", "board", "☕"],

  // Subscriptions and digital services shown on Gamerenter homepage
  ["Game Pass Premium — شارژ", 2799000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "🎮"],
  ["Game Pass Premium", 509000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "🎮"],
  ["Game Pass Essential", 499000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "🎮"],
  ["Game Pass Ultimate — شارژ", 4049000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "👑"],
  ["Game Pass PC", 249000, "subscriptions", "اشتراک‌ها", "PC", "pass", "💻"],
  ["Game Pass Ultimate Mobile", 4049000, "subscriptions", "اشتراک‌ها", "Mobile", "pass", "📱"],
  ["Game Pass Ultimate Gift Card", 5345000, "subscriptions", "اشتراک‌ها", "Xbox", "card", "🎁"],
  ["Game Pass Ultimate", 519000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "👑"],
  ["PlayStation Plus Essential", 3663000, "subscriptions", "اشتراک‌ها", "PlayStation", "pass", "➕"],
  ["PlayStation Plus Extra", 4912000, "subscriptions", "اشتراک‌ها", "PlayStation", "pass", "➕"],
  ["PlayStation Plus Premium", 5778000, "subscriptions", "اشتراک‌ها", "PlayStation", "pass", "➕"],

  // Steam gift cards shown on Gamerenter homepage
  ["Steam Gift Card — China", 329000, "giftcards", "گیفت‌کارت", "Steam · China", "card", "🎟️"],
  ["Steam Gift Card — Kazakhstan", 593000, "giftcards", "گیفت‌کارت", "Steam · Kazakhstan", "card", "🎟️"],
  ["Steam Gift Card — Vietnam", 1477000, "giftcards", "گیفت‌کارت", "Steam · Vietnam", "card", "🎟️"],
  ["Steam Gift Card — Global", 329000, "giftcards", "گیفت‌کارت", "Steam · Global", "card", "🌍"],
  ["Steam Gift Card — USA", 681000, "giftcards", "گیفت‌کارت", "Steam · USA", "card", "🇺🇸"],
  ["Steam Gift Card — Ukraine", 372000, "giftcards", "گیفت‌کارت", "Steam · Ukraine", "card", "🎟️"],
  ["Steam Gift Card — Turkey", 920000, "giftcards", "گیفت‌کارت", "Steam · Turkey", "card", "🎟️"],
  ["Steam Gift Card — Argentina", 920000, "giftcards", "گیفت‌کارت", "Steam · Argentina", "card", "🎟️"],

  // EA Play
  ["EA Play PSN", 1549000, "subscriptions", "اشتراک‌ها", "PlayStation", "pass", "EA"],
  ["EA Play Origin", 5678000, "subscriptions", "اشتراک‌ها", "PC · Origin", "pass", "EA"],
  ["EA Play Xbox", 2989000, "subscriptions", "اشتراک‌ها", "Xbox", "pass", "EA"],

  // Entertainment services shown on Gamerenter homepage
  ["Spotify Premium", 1852000, "entertainment", "خدمات سرگرمی", "Spotify", "pass", "♫"],
  ["YouTube Premium", 7076000, "entertainment", "خدمات سرگرمی", "YouTube", "pass", "▶"],
  ["Netflix Premium", 761000, "entertainment", "خدمات سرگرمی", "Netflix", "pass", "N"],
  ["Gift Card Activation Service", 349000, "entertainment", "خدمات سرگرمی", "Digital Service", "card", "✓"],

  // Accessories shown on Gamerenter homepage
  ["Xbox One Wireless Controller", 9149000, "accessories", "لوازم جانبی", "Xbox", "accessory", "🎮"],
  ["Xbox Wireless Controller", 10149000, "accessories", "لوازم جانبی", "Xbox", "accessory", "🎮"],
  ["DUALSHOCK 4 Wireless Controller", 6149000, "accessories", "لوازم جانبی", "PlayStation 4", "accessory", "🎮"]
];

const products = rawProducts.map((item, index) => ({
  id: `ks-${String(index + 1).padStart(3, "0")}`,
  name: item[0],
  price: item[1],
  categoryKey: item[2],
  category: item[3],
  platform: item[4],
  type: item[5],
  symbol: item[6],
  custom: Boolean(item[7]),
  featured: Boolean(item[8])
}));

const categoryCards = [
  { key: "fortnite", title: "Fortnite & Battlefield", subtitle: "بسته‌ها و کوین‌ها", symbol: "🎯" },
  { key: "games", title: "بازی‌ها", subtitle: "بازی‌های دیجیتال", symbol: "🎮" },
  { key: "subscriptions", title: "اشتراک‌ها", subtitle: "Game Pass و PS Plus", symbol: "👑" },
  { key: "giftcards", title: "گیفت‌کارت", subtitle: "شارژ و اعتبار", symbol: "🎟️" },
  { key: "entertainment", title: "سرگرمی", subtitle: "سرویس‌های دیجیتال", symbol: "▶️" },
  { key: "boardgames", title: "بردگیم", subtitle: "بازی‌های رومیزی", symbol: "🎲" },
  { key: "accessories", title: "لوازم جانبی", subtitle: "کنترلر و تجهیزات", symbol: "🕹️" }
];

const app = document.getElementById("app");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let searchTerm = "";
let detailQuantity = 1;
let toastTimer;
let cart = loadCart();

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const clean = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (products.some(p => p.id === id) && Number.isInteger(qty) && qty > 0 && qty <= 99) clean[id] = qty;
    }
    return clean;
  } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch { /* Browser storage may be disabled; cart remains in memory for this tab. */ }
  updateCartBadge();
}
function formatPrice(value) { return Number(value).toLocaleString("en-US"); }
function toFaDigits(value) { return String(value).replace(/[0-9]/g, d => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function getProduct(id) { return products.find(p => p.id === id); }
function cartUnits() { return Object.values(cart).reduce((sum, qty) => sum + qty, 0); }
function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => sum + ((getProduct(id)?.price || 0) * qty), 0);
}
function updateCartBadge() { cartCount.textContent = toFaDigits(cartUnits()); }
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function productDescription(product) {
  const name = product.name;
  const platform = product.platform;
  if (name === "Fortnite Crew Pack") return [
    "بسته ویژه Fortnite Crew برای بازی Fortnite.",
    "جزئیات مزایا و محتوای دوره فعال پیش از سفارش بررسی می‌شود.",
    "سازگاری حساب و شرایط فعال‌سازی را قبل از خرید بررسی کن.",
    "موجودی و روش تحویل با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
  if (name === "Fortnite Battle Pass") return [
    "Battle Pass بازی Fortnite برای دسترسی به محتوای فصل.",
    "محتوای قابل دریافت به فصل فعال و شرایط بازی بستگی دارد.",
    "قبل از سفارش، سازگاری حساب و فصل موردنظر را بررسی کن.",
    "موجودی و جزئیات فعال‌سازی با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
  if (name === "Battlefield 6 Battle Pass") return [
    "Battle Pass مربوط به بازی Battlefield 6.",
    "محتوای بسته به نسخه و دوره فعال بازی بستگی دارد.",
    "پلتفرم و سازگاری حساب را قبل از ثبت سفارش بررسی کن.",
    "موجودی و جزئیات تحویل با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
  if (name.startsWith("Battlefield 6 — 1,100 Coins")) return [
    "اعتبار درون‌بازی برای Battlefield 6.",
    "این محصول شامل مقدار ۱٬۱۰۰ کوین طبق عنوان درج‌شده است.",
    "پلتفرم و شرایط واریز به حساب را قبل از سفارش بررسی کن.",
    "موجودی و شیوه تحویل با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
  if (product.type === "game") return [
    `${name}، نسخه درج‌شده برای پلتفرم ${platform}.`,
    "این محصول در دسته بازی‌های دیجیتال فروشگاه قرار دارد.",
    "پیش از سفارش، پلتفرم و نسخه را با دستگاه و حساب خود تطبیق بده.",
    "موجودی و جزئیات تحویل پیش از نهایی‌سازی در تلگرام تأیید می‌شود."
  ];
  if (product.type === "pass") return [
    `${name} برای سرویس یا پلتفرم ${platform}.`,
    "محتوا و شرایط استفاده به نسخه و وضعیت همان سرویس بستگی دارد.",
    "پیش از سفارش، منطقه حساب و شرایط فعال‌سازی را بررسی کن.",
    "موجودی و شیوه تحویل با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
  if (product.type === "card") return [
    `${name} برای پلتفرم ${platform}.`,
    "این محصول برای شارژ یا افزودن اعتبار دیجیتال ارائه شده است.",
    "ریجن یا منطقه حساب باید با مشخصات کارت مطابقت داشته باشد.",
    "موجودی و جزئیات استفاده پیش از نهایی‌سازی در تلگرام تأیید می‌شود."
  ];
  if (product.type === "board") return [
    `${name} از مجموعه محصولات بردگیم Kingshop.`,
    "این محصول در دسته بازی‌های رومیزی و سرگرمی قرار می‌گیرد.",
    "پیش از سفارش، نسخه و مشخصات فیزیکی محصول را با پشتیبانی بررسی کن.",
    "موجودی و شیوه تحویل پس از هماهنگی در تلگرام تأیید می‌شود."
  ];
  return [
    `${name}، محصولی در دسته لوازم جانبی گیمینگ.`,
    `پلتفرم یا سازگاری درج‌شده: ${platform}.`,
    "مدل دقیق و سازگاری آن با دستگاه خود را پیش از سفارش بررسی کن.",
    "موجودی و جزئیات تحویل با پشتیبانی Kingshop در تلگرام هماهنگ می‌شود."
  ];
}
function productCard(product) {
  const badge = product.custom ? "قیمت اختصاصی Kingshop" : "ویترین Kingshop";
  return `
    <article class="product-card">
      <a class="product-link" href="#product/${product.id}" aria-label="مشاهده جزئیات ${escapeHTML(product.name)}">
        <div class="product-art ${escapeHTML(product.type)}">
          <span class="product-badge">${badge}</span>
          <span class="art-symbol">${escapeHTML(product.symbol)}</span>
          <span class="art-label">${escapeHTML(product.platform.toUpperCase())}</span>
        </div>
        <div class="product-info">
          <div class="product-category">${escapeHTML(product.category)}</div>
          <h3 class="product-title">${escapeHTML(product.name)}</h3>
          <div class="product-platform">${escapeHTML(product.platform)}</div>
          <div class="product-bottom">
            <div class="price">${formatPrice(product.price)} <small>تومان</small></div>
          </div>
        </div>
      </a>
      <button class="mini-add" data-action="add" data-id="${product.id}" aria-label="افزودن ${escapeHTML(product.name)} به سبد خرید" style="position:absolute;left:12px;bottom:15px">+</button>
    </article>`;
}
function productGrid(list) {
  if (!list.length) return `<div class="no-results">محصولی با این مشخصات پیدا نشد.</div>`;
  return `<div class="product-grid">${list.map(productCard).join("")}</div>`;
}
function setActiveNav(key) {
  document.querySelectorAll(".nav-item").forEach(link => link.classList.toggle("active", link.dataset.category === key));
}
function renderHome(list = products, title = "ویترین فروشگاه", subtitle = "محصول دلخواهت رو پیدا کن و برای جزئیات بیشتر وارد صفحه محصول شو.") {
  setActiveNav("all");
  const picks = products.filter(p => p.custom);
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow"><i></i> دنیای گیمینگ، یک انتخاب تا تو</span>
        <h1>بازی بعدی‌ات رو از <span>KINGSHOP</span> انتخاب کن</h1>
        <p>محصولات گیمینگ و دیجیتال را ببین، جزئیات هر محصول را بررسی کن و سفارش خودت را مستقیم از طریق تلگرام پیگیری کن.</p>
        <div class="hero-actions"><a class="btn btn-primary" href="#category/fortnite">مشاهده محصولات <span>←</span></a><a class="btn btn-secondary" href="#cart">رفتن به سبد خرید</a></div>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="hero-console"><span class="hero-k">K</span></div><span class="floating-tag tag-one">GAME ON ✦</span><span class="floating-tag tag-two">LEVEL UP</span></div>
    </section>

    <section class="section">
      <div class="section-heading"><div><h2>دسته‌بندی محصولات</h2><p>از دسته موردنظرت شروع کن</p></div></div>
      <div class="category-cards">${categoryCards.map(c => `<a class="category-card" href="#category/${c.key}"><span class="cat-icon">${c.symbol}</span><span><strong>${c.title}</strong><small>${c.subtitle}</small></span></a>`).join("")}</div>
    </section>

    <section class="section">
      <div class="section-heading"><div><h2>پیشنهادهای Kingshop</h2><p>محصولاتی که قیمتشان را خودت برای فروشگاه مشخص کردی</p></div><a href="#category/fortnite">همه این محصولات ←</a></div>
      ${productGrid(picks)}
    </section>

    <section class="section" id="catalog">
      <div class="section-heading"><div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(subtitle)}</p></div><span class="filter-chip">${toFaDigits(list.length)} محصول</span></div>
      ${productGrid(list)}
      <p class="source-note">یادداشت قیمت‌گذاری: محصولات واردشده از صفحه اصلی Gamerenter با ۱۵۰٬۰۰۰ تومان افزایش نسبت به قیمت قابل‌مشاهده ثبت شده‌اند. این فهرست، محصولات قیمت‌دارِ نمایش‌داده‌شده در صفحه اصلی است و لزوماً تمام موجودی صفحات داخلی آن فروشگاه نیست. موجودی و جزئیات تحویل هر سفارش باید در تلگرام تأیید شود.</p>
    </section>

    <section class="trust-strip">
      <div class="trust-item"><span class="trust-icon">✦</span><span><strong>جزئیات روشن</strong><small>قیمت و مشخصات قبل از ثبت سفارش دیده می‌شود.</small></span></div>
      <div class="trust-item"><span class="trust-icon">▣</span><span><strong>سبد خرید هوشمند</strong><small>تعداد و مبلغ کل به‌صورت خودکار محاسبه می‌شود.</small></span></div>
      <div class="trust-item"><span class="trust-icon">➤</span><span><strong>پیگیری در تلگرام</strong><small>پیام سفارش برای پشتیبانی آماده می‌شود.</small></span></div>
    </section>`;
}
function renderCategory(key) {
  const meta = categoryCards.find(c => c.key === key);
  if (!meta) return renderHome();
  setActiveNav(key);
  const list = products.filter(p => p.categoryKey === key);
  app.innerHTML = `
    <div class="breadcrumb"><a href="#home">خانه</a>　/　${escapeHTML(meta.title)}</div>
    <h1 class="page-title">${escapeHTML(meta.title)}</h1>
    <p class="page-subtitle">${escapeHTML(meta.subtitle)} · برای دیدن توضیحات کامل، روی کارت محصول بزن.</p>
    <div class="results-bar"><span>${toFaDigits(list.length)} محصول در این دسته</span><a class="filter-chip" href="#home">نمایش همه محصولات</a></div>
    ${productGrid(list)}`;
}
function renderSearch(term) {
  setActiveNav("all");
  const q = term.trim().toLocaleLowerCase();
  const list = products.filter(p => `${p.name} ${p.category} ${p.platform}`.toLocaleLowerCase().includes(q));
  app.innerHTML = `
    <div class="breadcrumb"><a href="#home">خانه</a>　/　جستجو</div>
    <h1 class="page-title">نتایج جستجو</h1>
    <p class="page-subtitle">عبارت جستجو: «${escapeHTML(term)}»</p>
    <div class="results-bar"><span>${toFaDigits(list.length)} نتیجه پیدا شد</span><a class="filter-chip" href="#home">پاک کردن جستجو</a></div>
    ${productGrid(list)}`;
}
function renderProduct(id) {
  const product = getProduct(id);
  if (!product) return renderNotFound();
  detailQuantity = 1;
  setActiveNav(product.categoryKey);
  const desc = productDescription(product);
  app.innerHTML = `
    <div class="breadcrumb"><a href="#home">خانه</a>　/　<a href="#category/${product.categoryKey}">${escapeHTML(product.category)}</a>　/　${escapeHTML(product.name)}</div>
    <div class="detail-layout">
      <div class="detail-art ${escapeHTML(product.type)}"><span class="art-symbol">${escapeHTML(product.symbol)}</span><span class="art-label">${escapeHTML(product.platform.toUpperCase())}</span></div>
      <section class="detail-panel">
        <div class="product-category">${escapeHTML(product.category)}</div>
        <h1>${escapeHTML(product.name)}</h1>
        <div class="detail-platform">پلتفرم / نسخه: ${escapeHTML(product.platform)}</div>
        <div class="detail-price">${formatPrice(product.price)} <small>تومان</small></div>
        <div class="detail-divider"></div>
        <h3 style="font-size:12px;margin:0 0 12px">توضیحات محصول</h3>
        <ul class="detail-description">${desc.map(line => `<li>${escapeHTML(line)}</li>`).join("")}</ul>
        <div class="detail-divider"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><span style="font-size:10px;color:var(--muted)">تعداد</span><div class="qty-control"><button data-action="detail-minus" aria-label="کم کردن تعداد">−</button><strong id="detailQty">۱</strong><button data-action="detail-plus" aria-label="زیاد کردن تعداد">+</button></div></div>
        <div class="detail-actions"><button class="btn btn-primary" data-action="add-detail" data-id="${product.id}">افزودن به سبد خرید <span>＋</span></button><a class="btn btn-secondary" href="#cart">سبد خرید</a></div>
        <p class="source-note">با افزودن محصول به سبد خرید، هنوز سفارشی ارسال نمی‌شود. ثبت سفارش نهایی با باز کردن گفت‌وگوی تلگرام و فشردن دکمه ارسال انجام می‌شود.</p>
      </section>
    </div>`;
}
function renderNotFound() {
  app.innerHTML = `<div class="empty-state"><div class="empty-icon">⌕</div><h2>محصول پیدا نشد</h2><p>ممکن است لینک محصول اشتباه باشد یا محصول از فهرست حذف شده باشد.</p><a class="btn btn-primary" href="#home">بازگشت به فروشگاه</a></div>`;
}
function renderCart() {
  setActiveNav("");
  const entries = Object.entries(cart).map(([id, qty]) => ({ product: getProduct(id), qty })).filter(x => x.product);
  if (!entries.length) {
    app.innerHTML = `<div class="breadcrumb"><a href="#home">خانه</a>　/　سبد خرید</div><div class="empty-state"><div class="empty-icon">▣</div><h2>سبد خریدت هنوز خالیه</h2><p>محصولات موردنظرت رو انتخاب کن تا اینجا نمایش داده بشن.</p><a class="btn btn-primary" href="#home">رفتن به فروشگاه</a></div>`;
    return;
  }
  const totalUnits = cartUnits();
  const total = cartTotal();
  const lines = entries.map(({ product, qty }) => `${product.name} ×${qty} — ${formatPrice(product.price * qty)} تومان`);
  const message = `سلام درخواست خرید شما در حال انجام هست صبور باشید\n\nلیست خرید شما :\n${lines.join("\n")}\n\nمبلغ کل : ${formatPrice(total)} تومان\n\nبا احترام، Kingshop`;
  const telegramLink = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`;
  app.innerHTML = `
    <div class="breadcrumb"><a href="#home">خانه</a>　/　سبد خرید</div>
    <h1 class="page-title">سبد خرید</h1>
    <p class="page-subtitle">محصولات انتخاب‌شده و مبلغ نهایی سفارش را بررسی کن.</p>
    <div class="cart-layout">
      <section class="cart-list" aria-label="محصولات سبد خرید">${entries.map(({product, qty}) => `
        <div class="cart-row">
          <div class="cart-thumb">${escapeHTML(product.symbol)}</div>
          <div><h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(product.platform)} · ${formatPrice(product.price)} تومان برای هر عدد</p><div class="row-price">جمع ردیف: ${formatPrice(product.price * qty)} تومان</div></div>
          <div class="cart-row-actions"><button data-action="decrease" data-id="${product.id}" aria-label="کم کردن">−</button><strong>${toFaDigits(qty)}</strong><button data-action="increase" data-id="${product.id}" aria-label="زیاد کردن">+</button><button class="remove" data-action="remove" data-id="${product.id}" aria-label="حذف محصول">×</button></div>
        </div>`).join("")}</section>
      <aside class="summary-card">
        <h3>خلاصه سفارش</h3>
        <div class="summary-line"><span>تعداد کل محصولات</span><strong>${toFaDigits(totalUnits)} عدد</strong></div>
        <div class="summary-line"><span>جمع قیمت محصولات</span><strong>${formatPrice(total)} تومان</strong></div>
        <div class="summary-line summary-total"><span>مبلغ کل</span><strong>${formatPrice(total)} <small style="font-size:10px;color:var(--muted)">تومان</small></strong></div>
        <div class="checkout-note">ثبت سفارش از طریق تلگرام انجام می‌شود. با زدن دکمه زیر، گفت‌وگوی پشتیبانی Kingshop باز می‌شود و متن سفارش به‌صورت خودکار در کادر پیام قرار می‌گیرد. برای ارسال نهایی باید دکمه ارسال تلگرام را بزنی.</div>
        <a class="btn btn-primary checkout-btn" href="${telegramLink}" target="_blank" rel="noopener noreferrer">ثبت نهایی سفارش در تلگرام <span>↗</span></a>
        <div class="summary-small">مخاطب ثابت: @${TELEGRAM_USERNAME}<br>سبد خرید بعد از باز کردن تلگرام پاک نمی‌شود.</div>
      </aside>
    </div>`;
}
function renderPage() {
  const route = decodeURIComponent(location.hash.replace(/^#/, "") || "home");
  if (route === "home") {
    const q = searchTerm.trim().toLocaleLowerCase();
    if (q) {
      const filtered = products.filter(p => `${p.name} ${p.category} ${p.platform}`.toLocaleLowerCase().includes(q));
      renderHome(filtered, "نتایج جستجو", `نتایج برای «${searchTerm}»`);
    } else renderHome();
  } else if (route === "cart") renderCart();
  else if (route.startsWith("product/")) renderProduct(route.split("/")[1]);
  else if (route.startsWith("category/")) renderCategory(route.split("/")[1]);
  else if (route.startsWith("search/")) renderSearch(route.slice(7));
  else renderHome();
  updateCartBadge();
}
function addProduct(id, amount = 1) {
  if (!getProduct(id)) return;
  cart[id] = Math.min(99, (cart[id] || 0) + amount);
  saveCart();
  showToast("محصول به سبد خرید اضافه شد.");
}
function changeQuantity(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  if (cart[id] > 99) cart[id] = 99;
  saveCart();
  renderCart();
}

app.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === "add") addProduct(id);
  if (action === "add-detail") { addProduct(id, detailQuantity); location.hash = "cart"; }
  if (action === "detail-plus") { detailQuantity = Math.min(99, detailQuantity + 1); const el = document.getElementById("detailQty"); if (el) el.textContent = toFaDigits(detailQuantity); }
  if (action === "detail-minus") { detailQuantity = Math.max(1, detailQuantity - 1); const el = document.getElementById("detailQty"); if (el) el.textContent = toFaDigits(detailQuantity); }
  if (action === "increase") changeQuantity(id, 1);
  if (action === "decrease") changeQuantity(id, -1);
  if (action === "remove") { delete cart[id]; saveCart(); renderCart(); showToast("محصول از سبد خرید حذف شد."); }
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  if (location.hash === "" || location.hash === "#home") renderPage();
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    const term = searchInput.value.trim();
    if (term) location.hash = `search/${encodeURIComponent(term)}`;
  }
  if (event.key === "Escape") {
    searchInput.value = "";
    searchTerm = "";
    if (location.hash === "" || location.hash === "#home") renderPage();
  }
});
window.addEventListener("hashchange", renderPage);
updateCartBadge();
renderPage();