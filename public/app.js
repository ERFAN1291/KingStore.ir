/* Kingshop storefront — static frontend, no database, no customer accounts. */
const TELEGRAM_USERNAME = "kingsupportir";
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
})).filter(product => !["boardgames", "accessories"].includes(product.categoryKey));

const categoryCards = [
  { key: "fortnite", title: "Fortnite & Battlefield", subtitle: "بسته‌ها و کوین‌ها", symbol: "🎯" },
  { key: "games", title: "بازی‌ها", subtitle: "بازی‌های دیجیتال", symbol: "🎮" },
  { key: "subscriptions", title: "اشتراک‌ها", subtitle: "Game Pass و PS Plus", symbol: "👑" },
  { key: "giftcards", title: "گیفت‌کارت", subtitle: "شارژ و اعتبار", symbol: "🎟️" },
  { key: "entertainment", title: "سرگرمی", subtitle: "سرویس‌های دیجیتال", symbol: "▶️" }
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


// Artwork used by both product cards and product detail pages.
// Local image files are used for the four Kingshop custom products selected by the owner.
const PRODUCT_ARTWORK = {
  "Fortnite Crew Pack": "assets/products/fortnite-crew.jpg",
  "Fortnite Battle Pass": "assets/products/fortnite-battle-pass.webp",
  "Battlefield 6 Battle Pass": "assets/products/battlefield-6-battle-pass.jpg",
  "Battlefield 6 — 1,100 Coins": "assets/products/battlefield-6-coins.jpg",
  "Bodycam": "https://dabbe.sazito.com/apiuploads/gamerenter/uploads/image/rootimage/16102/6602b379942179c8d3f37f79b0731497.webp?h=800&w=800",
  "Forza Horizon 6": "https://store-images.s-microsoft.com/image/apps.47378.13758467164481545.c998f207-34a5-4a78-8843-178e2acdf371.a6be6fee-fc3c-4547-9b9a-478ba3fd0d81",
  "EA SPORTS FC 27": "https://image.api.playstation.com/vulcan/ap/rnd/202607/2321/31767ed959062148430bb9b54aa5cf1861c02496bdfeea2a.png",
  "God of War": "https://antistar.fr/images/upload/gow_1544619550.png",
  "Spider-Man: Miles Morales": "https://image.api.playstation.com/vulcan/img/rnd/202010/2911/F2gMXt95lsWe7F1dOMUoEttO.jpg",
  "Resident Evil 7: Biohazard": "https://rare-gallery.com/uploads/posts/108527-resident-evil-7-biohazard-e3-2016-zombie-horror-playstation-4-xbox-one-windows-best-games.jpg",
  "Pac-Man Museum": "https://gfn.ru/media/images/art_image-pac-man-museum-d797260a.original.jpg",
  "Crash Team Racing Nitro-Fueled": "https://cucdn.creativeuncut.com/gallery-37/art/ctrnf-key-art.jpg",
  "Hades": "https://static.actugaming.net/media/2020/09/Switch_Hades_Hero.jpg",
  "Uncharted 4": "https://cdn.myportfolio.com/babf9577def101884554d0d345fd30e2/7d55f84c-888a-43b8-a6cc-4c6b09ab82b3_rw_1920.JPG?h=9dc9dc8708b0ab0101cebcc5a834c78f",
  "Assassin's Creed Mirage": "https://media.nichegamer.com/wp-content/uploads/2023/11/assassins-creed-mirage-11-13-23-2.jpg",
  "Prince of Persia: The Lost Crown": "https://images.rpgsite.net/image/da49c9a1/132504/original/Prince-of-Persia-The-Lost-Crown_KeyArt.jpg",
  "SpongeBob SquarePants: Battle for Bikini Bottom": "https://cdn1.epicgames.com/offer/b3d490d845c040ee82fd02f400ab0efc/SB_BfBB-KEY_ART-11253x6000-89f4a3ad42544743411af84e37ec49861_2560x1440-36702a2cb33f94b22044b4feadf99ae3",
  "Dying Light 2": "https://media.altchar.com/prod/images/original/gm-99a05952-fea4-4434-8135-2a014f689d0a-dyinglight2keyart.jpeg",
  "Mortal Kombat 11": "https://images.wallpapersden.com/image/download/mortal-kombat-11-poster_a2pmbW6UmZqaraWkpJRobWplrWdma2s.jpg",
  "Cyberpunk 2077": "https://press.cdn.cdpr.app/media/thumbnails/cyberpunk2077_afterlife2048x1152_en_q90_680x680.png",
  "Avatar: Frontiers of Pandora": "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/18SUzqEXhDog0ArxeDn7xu/d7c327be4f25dd2f70cafbaae7e663e9/AFOP_KEY_ART_WIDE_VERSION_UbisoftForward_June12th_2023_8.15pmCET-11.15amPT_1920x1080_A-SONY.jpg",
  "Mario + Rabbids Kingdom Battle": "https://images.rpgsite.net/image/da49c9a1/54768/original/MKRB_Keyart.jpg",
  "Call of Duty: Vanguard": "https://i0.wp.com/thekoalition.com/images/2021/12/cropped-1920-1080-1189317.png?fit=1920%2C1080&ssl=1",
  "Vikings: Wolves of Midgard": "https://static.wixstatic.com/media/feb589_235d5170554d4ace940fa141e5b32dcf~mv2.jpg/v1/fill/w_3000%2Ch_2530%2Cal_c%2Cq_90/file.jpg",
  "Sonic x Shadow Generations": "https://prcdn.freetls.fastly.net/release_image/5397/6264/5397-6264-e442246125c104dddf7d638b2d195135-1280x720.jpg?auto=webp&fit=bounds&format=jpeg&height=1260&width=2400",
  "Naruto Shippuden: Ultimate Ninja Storm 4": "https://m.media-amazon.com/images/M/MV5BYzQ3MzIzODctNTY0Mi00MGUyLThjNTMtMTgxY2E1NjNkMjM1XkEyXkFqcGc%40._V1_.jpg",
  "Dead Island 2": "https://album.mediaset.es/eimg/2023/04/18/dead-island-2_509f.jpg?h=900&w=1200",
  "Skull and Bones": "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/YnrOQtfJNrZwoDYi2ndWG/de17e61ae85e5beece5c9aa518430f59/skullandbones_media_01.jpg",
  "Minecraft Legends Deluxe Edition": "https://prod.assets.earlygamecdn.com/images/png-Minecraft-Legends-Keyart.png?transform=Card+Publication+Webp",
  "Wild Hearts": "https://s25.q4cdn.com/103200307/files/doc_multimedia/WOLF_MasterFile_7680x4320_RGB_300dpi_SImp_%281%29.jpg",
  "Suicide Squad: Kill the Justice League": "https://www.gamereactor.eu/media/35/keyartsuicide_3593533b.jpg",
  "Gotham Knights": "https://assets.gnwcdn.com/gotham-knights_g32QKCX.jpg",
  "Crash Team Rumble": "https://image.api.playstation.com/vulcan/ap/rnd/202303/2121/4ccf4bff4ecc8c826dca507d8ad083db499ff2efe4d0b0d2.jpg",
  "Stray": "https://ithardware.pl/artykuly/hd/22372_1.jpg",
  "Marvel's Guardians of the Galaxy": "https://cdn2.unrealengine.com/egs-marvelsguardiansofthegalaxy-eidosmontral-s1-2560x1440-1d16e9258fe6.jpg",
  "Sifu": "https://assets.st-note.com/production/uploads/images/130235385/rectangle_large_type_2_79cbbb40275c9d4ad62b1d1b3b53cfe3.jpeg?fit=bounds&height=2000&quality=85&width=2000",
  "UFC 4": "https://image.api.playstation.com/vulcan/ap/rnd/202304/1709/24cfa02748970cf5df86052cc3bab1aeefe701231a87081f.png",
  "Back 4 Blood": "https://images.squarespace-cdn.com/content/59af2189c534a58c97bd63b3/1634827771727-7EH2MKW77JGUZTWMU9ZH/Back%2B4%2BBlood%2B%2Bsquad.jpg?content-type=image%2Fjpeg&format=1500w",
  "Life is Strange: True Colors": "https://static.actugaming.net/media/2021/03/life-is-strange-true-colors-key-art-e1616089545117.jpg",
  "LIMBO": "https://assets.nintendo.com/image/upload/q_auto%3Abest/f_auto/dpr_2.0/store/software/switch/70010000005802/19a3297c0c77743d3e2fc30b137d6c652608bc6b2c1cccf1aef48836e96a685e",
  "Football Manager 27": "https://www.kotaworld.it/images/2026/09/22/football-manager-27-cover-1600x900-1_risultato_medium.jpg",
  "Metro 2039 (Pre-Order)": "https://xboxwire.thesourcemediaassets.com/sites/2/2026/08/M2039_KeyArt_3840x2160_Logo_Center-1-ecec36c090b8f1249f76-1600x900.jpg",
  "Metro 2033 Redux": "https://www.pcgameshardware.de/screenshots/original/2026/10/METRO-2033-Redux-Key-Art-Logo-pcgh_artwork.jpg",
  "Alan Wake's American Nightmare": "https://3.bp.blogspot.com/-bxw-znMsLAM/VX5XpyRlcYI/AAAAAAAAAF8/zWx1yfJ535U/s1600/Alan%2BWake%2BAmerican%2BNightmare%2B%25282012%2529.png",
  "FINAL FANTASY VII REVELATION (Pre-Order)": "https://imagenes.hobbyconsolas.com/files/image_1920_1080/uploads/imagenes/2026/06/24/6a3b8f7080cf28-64083016.jpeg",
  "Stranger Than Heaven (Pre-Order)": "https://xboxwire.thesourcemediaassets.com/sites/5/Stranger-Than-Heaven-fd4f7864afa38b811489.jpg",
  "Rayman Legends Retold": "https://cdn.uc.assets.prezly.com/85d28e13-10f2-4572-a601-65cf25a475ec/RLR_KeyArt_16x9_060226_3PM_PT.png",
  "Rehaunted": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4538140/header.jpg",
  "Paralives": "https://assets.games.gg/paralives_roadmap_pets_seasons_pools_early_hero_169d11e1b9.webp",
  "Persona 4 Revival (Pre-Order)": "https://cdn.sega.co.uk/mhc-sega/public/styles/3840/public/content/media/images/raster/s_a_p4r_gamepage_hero_dt_3840x2160-6c4389e1.jpg.webp?itok=OPzwJ9-g"
};

function getProductArtwork(product) {
  if (PRODUCT_ARTWORK[product.name]) return PRODUCT_ARTWORK[product.name];
  if (product.name.startsWith("Game Pass")) return "assets/products/xbox-game-pass.svg";
  if (product.name.startsWith("PlayStation Plus")) return "assets/products/playstation-plus.svg";
  if (product.name.startsWith("Steam Gift Card")) return "assets/products/steam-gift-card.svg";
  if (product.name.startsWith("EA Play")) return "assets/products/ea-play.svg";
  if (product.name === "Spotify Premium") return "assets/products/spotify-premium.svg";
  if (product.name === "YouTube Premium") return "assets/products/youtube-premium.svg";
  if (product.name === "Netflix Premium") return "assets/products/netflix-premium.svg";
  if (product.name === "Gift Card Activation Service") return "assets/products/digital-activation.svg";
  return "";
}

function getPlatformMark(product) {
  const platform = product.platform.toLowerCase();
  const name = product.name.toLowerCase();
  // One mark only: Battlefield products use BF, never a combined EA + BF badge.
  if (name.startsWith("battlefield 6")) return { label: "BF", title: "Battlefield 6", className: "mark-bf" };
  if (platform === "fortnite") return { label: "FN", title: "Fortnite", className: "mark-fortnite" };
  if (platform.includes("playstation") || /\bps[345]\b/i.test(platform)) return { label: "PS", title: "PlayStation", className: "mark-playstation", src: "https://cdn.simpleicons.org/playstation/ffffff" };
  if (platform.includes("xbox")) return { label: "X", title: "Xbox", className: "mark-xbox", src: "https://cdn.simpleicons.org/xbox/107c10" };
  if (platform.includes("steam")) return { label: "S", title: "Steam", className: "mark-steam", src: "https://cdn.simpleicons.org/steam/ffffff" };
  if (platform.includes("nintendo")) return { label: "N", title: "Nintendo Switch", className: "mark-nintendo", src: "https://cdn.simpleicons.org/nintendoswitch/e60012" };
  if (platform.includes("spotify")) return { label: "S", title: "Spotify", className: "mark-spotify", src: "https://cdn.simpleicons.org/spotify/1ed760" };
  if (platform.includes("youtube")) return { label: "Y", title: "YouTube", className: "mark-youtube", src: "https://cdn.simpleicons.org/youtube/ff0033" };
  if (platform.includes("netflix")) return { label: "N", title: "Netflix", className: "mark-netflix", src: "https://cdn.simpleicons.org/netflix/e50914" };
  if (platform.includes("mobile")) return { label: "M", title: "Mobile", className: "mark-mobile" };
  if (platform.includes("pc") || platform.includes("origin")) return { label: "PC", title: "PC", className: "mark-pc" };
  if (platform.includes("digital service")) return { label: "✦", title: "Digital Service", className: "mark-digital" };
  return { label: "G", title: "Gaming", className: "mark-generic" };
}

function platformMarkMarkup(product) {
  const mark = getPlatformMark(product);
  const fallback = `<span class="mark-fallback">${escapeHTML(mark.label)}</span>`;
  const icon = mark.src
    ? `<img src="${escapeHTML(mark.src)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('has-fallback');this.remove()">${fallback}`
    : fallback;
  return `<span class="platform-mark ${mark.className}" title="${escapeHTML(mark.title)}" aria-label="${escapeHTML(mark.title)}">${icon}</span>`;
}

function productArtworkMarkup(product, detail = false) {
  const src = getProductArtwork(product);
  const symbol = `<span class="art-symbol">${escapeHTML(product.symbol)}</span>`;
  if (!src) return symbol;
  const imgClass = detail ? "detail-photo" : "product-photo";
  const loading = detail ? "eager" : "lazy";
  return `${symbol}<img class="${imgClass}" src="${escapeHTML(src)}" alt="${escapeHTML(product.name)}" loading="${loading}" decoding="async" onload="this.parentNode.classList.add('has-photo')" onerror="this.remove()">`;
}

function cartArtworkMarkup(product) {
  const src = getProductArtwork(product);
  const symbol = `<span class="cart-art-symbol">${escapeHTML(product.symbol)}</span>`;
  if (!src) return symbol;
  return `${symbol}<img class="cart-photo" src="${escapeHTML(src)}" alt="${escapeHTML(product.name)}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('has-photo')" onerror="this.remove()">`;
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
  return `
    <article class="product-card">
      <a class="product-link" href="#product/${product.id}" aria-label="مشاهده جزئیات ${escapeHTML(product.name)}">
        <div class="product-art ${escapeHTML(product.type)}">
          ${productArtworkMarkup(product)}
          ${platformMarkMarkup(product)}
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
      <div class="detail-art ${escapeHTML(product.type)}">${productArtworkMarkup(product, true)}${platformMarkMarkup(product)}</div>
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
          <div class="cart-thumb ${escapeHTML(product.type)}">${cartArtworkMarkup(product)}</div>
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
        <p class="vpn-warning" role="note"><span class="vpn-warning-icon" aria-hidden="true">!</span><span>برای باز شدن صحیح گفت‌وگوی تلگرام، قبل از ثبت نهایی VPN را روشن کنید؛ در غیر این صورت ممکن است لینک باز نشود.</span></p>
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