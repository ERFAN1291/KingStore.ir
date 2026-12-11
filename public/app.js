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

const PRODUCT_IMAGES = {
  "ks-001": "https://media.altchar.com/prod/images/gm_featured_image/f7e35911c892-fortnite-crew.jpg",
  "ks-002": "https://media.altchar.com/prod/images/gm_featured_image/f7e35911c892-fortnite-crew.jpg",
  "ks-003": "https://media.vandal.net/m/19/193591/battlefield-6-202511211385164_1.jpg",
  "ks-004": "https://media.vandal.net/m/19/193591/battlefield-6-202511211385164_1.jpg",
  "ks-005": "https://cdn.cloudflare.steamstatic.com/steam/apps/2406770/header.jpg",
  "ks-006": "https://www.game.co.uk/images/imgzoom/37/37379369_xxl.jpg",
  "ks-007": "https://img.netzwelt.de/dw1600_dh900_sw1072_sh603_sx0_sy0_sr16x9_nu2/picture/original/2026/07/ea-sports-fc-27-standard-edition-cover-469064.jpeg",
  "ks-008": "https://img.netzwelt.de/dw1600_dh900_sw1072_sh603_sx0_sy0_sr16x9_nu2/picture/original/2026/07/ea-sports-fc-27-standard-edition-cover-469064.jpeg",
  "ks-009": "https://fixit.com.bd/wp-content/uploads/2023/09/cover-11-1.webp",
  "ks-010": "https://bestmart.cl/cdn/shop/files/juego-ps4-spiderman-miles-morales-7688887.png?v=1758549777",
  "ks-011": "https://www.lapolar.cl/dw/image/v2/BCPP_PRD/on/demandware.static/-/Sites-master-catalog/default/dw79ca46f7/images/large/21098183.jpg?sh=1200&sm=fit&sw=1200",
  "ks-012": "https://myshopville.com/cdn/shop/files/Pac-man-Museum-Nintendo-Switch-COVER.jpg?v=1733525479",
  "ks-013": "https://bitjumpgames.com/cdn/shop/files/Crash-Team-Racing-Nitro-Fueled---Nintendo-Switch_1.jpg?v=1761673778&width=1500",
  "ks-014": "https://cdn.igm.gg/PROD/202510/f32023ed/orig.jpg",
  "ks-015": "https://i5.walmartimages.com/asr/8c237119-800b-4f9f-9f2b-63beaf2105c7_1.beaddafb0fc32766074059459cf02fc0.jpeg",
  "ks-016": "https://cdn.contentspeed.ro/dualsim.websales.ro/cs-content/cs-photos/products/original/assassins-creed-mirage-joc-pentru-ps5-disc_13763_1_17799862362684.jpg",
  "ks-017": "https://www.goodgame.co.il/images/itempics/3307216265115_080120241644511.jpg",
  "ks-018": "https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/2239/PMP00001710008/full_image-1.jpeg",
  "ks-019": "https://mightyape.co.ke/public/uploads/all/OgtzcmA9QA4rNgTprl7LLmDnwyyx8uIf75A5KCUj.jpg",
  "ks-020": "https://ecommerce.datablitz.com.ph/cdn/shop/files/ngfnfgxcxcvv_800x.jpg?v=1713175041",
  "ks-021": "https://i5-mx.walmartimages.com/mg/gm/3pp/asr/6e7f323f-932c-4de4-a797-33a57da7c1e6.4b1b5987b6b39fd444b86d844ecc4fd1.jpeg?odnBg=ffffff&odnHeight=2000&odnWidth=2000",
  "ks-022": "https://cdn.awsli.com.br/600x1000/2871/2871689/produto/386151323/avatar-frontiers-of-pandora-ps5-5yucfpzrc4.png",
  "ks-023": "https://media.falabella.com/falabellaCO/126693495_01/w%3D1500%2Ch%3D1500%2Cfit%3Dcover",
  "ks-024": "https://ecommerce.datablitz.com.ph/cdn/shop/products/6477142_sd_5951cdc1-8bad-4939-a445-7d92f1a81b69.jpg?v=1676856242",
  "ks-025": "https://m.media-amazon.com/images/M/MV5BNzc0NTc2YWEtNzE1YS00NGQ1LWE3OGMtNDY2OGVhZjIwYjcxXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
  "ks-026": "https://media.rueducommerce.fr/mktp/product/productImage/8/65/da8947aaac3549abb9b4b299192b9ea7.webp",
  "ks-027": "https://media.falabella.com/falabellaPE/124694513_01/public",
  "ks-028": "https://www.games2egypt.com/Images/Products/25261?fileFormat=2&height=700&v=637264699246430000",
  "ks-029": "https://media.gamestop.com/i/gamestop/11206917-11206914?fmt=auto&h=768&w=768",
  "ks-030": "https://www.storeplay.pe/files/images/productos/1771540256-minecraft-legends-deluxe-edition-ps5-0.webp",
  "ks-031": "https://i5.walmartimages.com/seo/Wild-Hearts-PlayStation-5_cb77ce08-21ed-42b2-94b9-b85a9fb8e6a4.bce4e54209481137248e2e7f34df2979.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768",
  "ks-032": "https://i5.walmartimages.com/asr/3932b582-ca5b-4911-90e7-92f7ca642a89.74b1b485394ff826cca0fe5a4043c1b8.jpeg",
  "ks-033": "https://i5.walmartimages.com/seo/Gotham-Knights-PlayStation-5_893cd3bc-4618-4ba9-b91a-cebdc3d3a172.4fc0b62ce39a979091f16f490b6ca025.jpeg",
  "ks-034": "https://nelooq.com/liveimages/nelooq_cms_products/1302752251.jpg",
  "ks-035": "https://media.gamestop.com/i/gamestop/11207207?fmt=auto&h=768&w=768",
  "ks-036": "https://toyorgame.com.sg/cdn/shop/products/CoverPS4_d4822cf9-20c0-4083-9a90-32b1601df856.jpg?v=1632298175",
  "ks-037": "https://product.hstatic.net/1000231532/product/a77bcdb2e19246b0abb007238e4e7e82_4f66072afbf54f4ab20e15b969b0317d.jpg",
  "ks-038": "https://cdn.awsli.com.br/800x800/2692/2692577/produto/247106598/ufc-4-xbox-one-midia-digital-a88e56c8-n7kjzwj46u.jpg",
  "ks-039": "https://8-bits.cl/cdn/shop/products/back4bloodps5.jpg?v=1697305019&width=1445",
  "ks-040": "https://img.pchome.com.tw/cs/items/DGBJGAA900FCHAP/000001_1659326372.jpg",
  "ks-041": "https://a.allegroimg.com/original/11af0a/7bd232944b71ab8109db8de2d686/LIMBO-PL-XBOX-ONE-X-S-KLUCZ",
  "ks-042": "https://www.kotaworld.it/images/2026/09/22/football-manager-27-cover-1600x900-1_risultato_medium.jpg",
  "ks-043": "https://arkaden.dk/app/uploads/2026/04/M2039_KeyArt_3840x2160_Variant-scaled.jpg",
  "ks-044": "https://www.wog.ch/nas/cover_xl/x1/x1_metro2033redux.jpg",
  "ks-045": "https://store-images.s-microsoft.com/image/apps.1865.71809554577530464.cb2c0ad9-fe6e-458d-8dc5-24fd7199c312.662daaf1-db78-407c-8782-2a270069ba78",
  "ks-046": "https://image.news.livedoor.com/newsimage/stf/4/e/4e30c_1838_95bfc6ee967ab2aec8a1692c4d20ac67.jpg",
  "ks-047": "https://tgs.sega.jp/2026/ja/lineup/01/img/header.webp",
  "ks-048": "https://nintendo-online.de/_next/image?q=90&url=https%3A%2F%2Fcdn.nintendo-online.de%2F1786132748122-44-d72e7519-6784-4af6-80a6-586a5e735f96-coc5tb-igdb-original.webp&w=3840",
  "ks-049": "https://arkaden.dk/app/uploads/2026/04/M2039_KeyArt_3840x2160_Variant-scaled.jpg",
  "ks-050": "https://image.news.livedoor.com/newsimage/stf/4/e/4e30c_1838_95bfc6ee967ab2aec8a1692c4d20ac67.jpg",
  "ks-051": "https://tgs.sega.jp/2026/ja/lineup/01/img/header.webp",
  "ks-052": "https://cdn.cloudflare.steamstatic.com/steam/apps/4538140/header.jpg",
  "ks-053": "https://nintendo-online.de/_next/image?q=90&url=https%3A%2F%2Fcdn.nintendo-online.de%2F1786132748122-44-d72e7519-6784-4af6-80a6-586a5e735f96-coc5tb-igdb-original.webp&w=3840",
  "ks-054": "https://cdn.simulationdaily.com/2025/06/9a712bc8-new-paralives-logo.jpg",
  "ks-055": "https://cdn.alza.cz/Foto/ImgGalery/Image/persona-4-revival-keyart-characters.jpg",
  "ks-088": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-089": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-090": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-091": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-092": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-093": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-094": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-095": "https://cms-assets.xboxservices.com/assets/4c/c2/4cc260a2-868b-4f21-9cdc-ca7f238ed529.jpg?h=600&n=Ultimate-Boxart-1080x1080.jpg&o=f&q=90&w=600",
  "ks-096": "https://www.sony.jp/playstation/module_images/C1/item23.jpg",
  "ks-097": "https://www.sony.jp/playstation/module_images/C1/item23.jpg",
  "ks-098": "https://www.sony.jp/playstation/module_images/C1/item23.jpg",
  "ks-099": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-100": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-101": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-102": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-103": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-104": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-105": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-106": "https://giftcardsify.com/image/cache/catalog/giftcards-products/steam-gift-card-800x800.png",
  "ks-107": "https://livecards.net/_pi/ea-origin-gift-card-30-eur-de-76718.jpg?v=1",
  "ks-108": "https://livecards.net/_pi/ea-origin-gift-card-30-eur-de-76718.jpg?v=1",
  "ks-109": "https://livecards.net/_pi/ea-origin-gift-card-30-eur-de-76718.jpg?v=1",
  "ks-110": "https://cdn.mos.cms.futurecdn.net/uWzrrjPJhUwZhaHPjDYcmn.jpg",
  "ks-111": "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5yPDlL0BMavKfCBZ5sLOuJEbVHWudG1gXRDtQu0BQn9Bq5p5mxO.jpg",
  "ks-112": "https://logowik.com/content/uploads/images/netflix-wordmark4555.logowik.com.webp",
  "ks-113": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 420%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x2=%221%22 y2=%221%22%3E%3Cstop stop-color=%22%238b5cf6%22/%3E%3Cstop offset=%221%22 stop-color=%22%232a1745%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22640%22 height=%22420%22 rx=%2240%22 fill=%22%230e0c15%22/%3E%3Crect x=%2276%22 y=%2270%22 width=%22488%22 height=%22280%22 rx=%2230%22 fill=%22url(%23g)%22 stroke=%22%23c5adff%22 stroke-opacity=%22.5%22 stroke-width=%226%22/%3E%3Cpath d=%22M125 150h390M125 190h220%22 stroke=%22white%22 stroke-opacity=%22.18%22 stroke-width=%2212%22 stroke-linecap=%22round%22/%3E%3Ccircle cx=%22485%22 cy=%22285%22 r=%2240%22 fill=%22%23f5eaff%22/%3E%3Cpath d=%22M465 285l14 14 29-34%22 fill=%22none%22 stroke=%22%236b35c8%22 stroke-width=%2210%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3Ctext x=%22125%22 y=%22278%22 font-family=%22Arial%22 font-weight=%22700%22 font-size=%2234%22 fill=%22white%22%3EDIGITAL%3C/text%3E%3Ctext x=%22125%22 y=%22320%22 font-family=%22Arial%22 font-weight=%22700%22 font-size=%2234%22 fill=%22white%22%3EACTIVATION%3C/text%3E%3C/svg%3E"
};

function getPlatformBadge(platform) {
  const value = String(platform || "").toLowerCase();
  let brand = "generic", fallback = "✦", icon = "";
  if (value.includes("playstation") || value.includes("ps4") || value.includes("ps5")) {
    brand = "playstation"; fallback = "PS"; icon = "playstation";
  } else if (value.includes("xbox")) {
    brand = "xbox"; fallback = "X"; icon = "xbox";
  } else if (value.includes("steam")) {
    brand = "steam"; fallback = "S"; icon = "steam";
  } else if (value.includes("nintendo")) {
    brand = "nintendo"; fallback = "N"; icon = "nintendo";
  } else if (value.includes("fortnite")) {
    brand = "epic"; fallback = "F"; icon = "epicgames";
  } else if (value.includes("battlefield")) {
    brand = "ea"; fallback = "BF"; icon = "ea";
  } else if (value.includes("spotify")) {
    brand = "spotify"; fallback = "♫"; icon = "spotify";
  } else if (value.includes("youtube")) {
    brand = "youtube"; fallback = "▶"; icon = "youtube";
  } else if (value.includes("netflix")) {
    brand = "netflix"; fallback = "N"; icon = "netflix";
  } else if (value.includes("origin") || value.includes("ea")) {
    brand = "ea"; fallback = "EA"; icon = "ea";
  } else if (value.includes("mobile")) {
    brand = "mobile"; fallback = "▯";
  } else if (value.includes("pc")) {
    brand = "pc"; fallback = "PC"; icon = "windows";
  } else if (value.includes("digital")) {
    brand = "digital"; fallback = "✦";
  }
  const iconMarkup = icon
    ? `<img src="https://cdn.simpleicons.org/${icon}/ffffff" alt="" loading="lazy" onerror="this.remove()">`
    : "";
  return `<span class="platform-mark platform-${brand}" role="img" aria-label="پلتفرم ${escapeHTML(platform)}" title="${escapeHTML(platform)}"><span class="platform-fallback">${fallback}</span>${iconMarkup}</span>`;
}

function productImage(product, className) {
  if (!product.image) return "";
  return `<img class="${className}" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.remove()">`;
}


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
})).filter(product => !["boardgames", "accessories"].includes(product.categoryKey)).map(product => ({
  ...product,
  image: PRODUCT_IMAGES[product.id] || ""
}));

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
          <span class="art-symbol" aria-hidden="true">${escapeHTML(product.symbol)}</span>
          ${productImage(product, "product-cover")}
          ${getPlatformBadge(product.platform)}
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
      <div class="detail-art ${escapeHTML(product.type)}"><span class="art-symbol" aria-hidden="true">${escapeHTML(product.symbol)}</span>${productImage(product, "detail-cover")}${getPlatformBadge(product.platform)}<span class="art-label">${escapeHTML(product.platform.toUpperCase())}</span></div>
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
          <div class="cart-thumb"><span aria-hidden="true">${escapeHTML(product.symbol)}</span>${productImage(product, "cart-cover")}</div>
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
        <div class="vpn-warning" role="note"><span class="vpn-warning-icon" aria-hidden="true">!</span><span>برای باز شدن صحیح گفت‌وگوی تلگرام، قبل از ثبت سفارش VPN خود را روشن کنید. در غیر این صورت ممکن است لینک تلگرام باز نشود.</span></div>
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