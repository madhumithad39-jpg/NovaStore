/* =========================================================
   NOVASTORE — PRODUCT CATALOG & RENDERING
   ========================================================= */

const IMG = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

/* ---------- Product Data ---------- */
const PRODUCTS = [
  {
    id: 1, title: "Aether Pro Wireless Headphones", category: "Audio",
    price: 2499, oldPrice: 3299, rating: 4.8, reviewsCount: 214, isNew: false,
    images: [IMG("photo-1505740420928-5e560c06d30e"), IMG("photo-1546868871-7041f2a55e12"), IMG("photo-1517336714731-489689fd1ca8")],
    desc: "Immerse yourself in studio-grade sound. Aether Pro delivers adaptive noise cancellation, 40-hour battery life, and a featherlight titanium frame built for all-day comfort.",
    specs: { "Driver Size": "40mm Dynamic", "Battery Life": "40 hours (ANC on)", "Connectivity": "Bluetooth 5.3, USB-C", "Weight": "245g", "Noise Cancellation": "Adaptive Hybrid ANC", "Warranty": "2 Years" },
    stock: 34
  },
  {
    id: 2, title: "Pulse Air Earbuds", category: "Audio",
    price: 1299, oldPrice: 1599, rating: 4.6, reviewsCount: 189, isNew: true,
    images: [IMG("photo-1572569511254-d8f925fe2cbb"), IMG("photo-1625842206098-1a9b4bd4a0f7")],
    desc: "Ultra-compact true wireless earbuds with spatial audio, IPX5 sweat resistance, and a pocket-sized charging case good for 24 extra hours.",
    specs: { "Driver Size": "11mm", "Battery Life": "6h + 24h case", "Connectivity": "Bluetooth 5.3", "Water Resistance": "IPX5", "Warranty": "1 Year" },
    stock: 58
  },
  {
    id: 3, title: "NovaBook Air 14\"", category: "Laptops",
    price: 12999, oldPrice: 14999, rating: 4.9, reviewsCount: 342, isNew: false,
    images: [IMG("photo-1496181133206-80ce9b88a853"), IMG("photo-1517336714731-489689fd1ca8")],
    desc: "A featherweight powerhouse. NovaBook Air pairs a stunning 14-inch Liquid Retina display with all-day battery life and silent fanless performance.",
    specs: { "Processor": "NovaCore X2 (10-core)", "RAM": "16GB Unified", "Storage": "512GB SSD", "Display": "14\" 120Hz Liquid Retina", "Battery": "Up to 18 hours", "Weight": "1.24kg" },
    stock: 21
  },
  {
    id: 4, title: "NovaBook Pro 16\"", category: "Laptops",
    price: 21999, oldPrice: 23999, rating: 4.9, reviewsCount: 156, isNew: true,
    images: [IMG("photo-1585386959984-a4155224a1ad"), IMG("photo-1496181133206-80ce9b88a853")],
    desc: "Built for creators. The NovaBook Pro packs desktop-class performance, a mini-LED display, and studio-quality speakers into a milled aluminum chassis.",
    specs: { "Processor": "NovaCore X3 Max (14-core)", "RAM": "32GB Unified", "Storage": "1TB SSD", "Display": "16\" Mini-LED 120Hz", "Battery": "Up to 22 hours", "Weight": "2.1kg" },
    stock: 12
  },
  {
    id: 5, title: "Chrono Watch SE", category: "Wearables",
    price: 2999, oldPrice: 3499, rating: 4.7, reviewsCount: 278, isNew: false,
    images: [IMG("photo-1523275335684-37898b6baf30"), IMG("photo-1523206489230-c012c64b2b48")],
    desc: "Your health, decoded. Chrono Watch SE tracks heart rate, sleep, blood oxygen and 40+ workouts, wrapped in a sapphire crystal display.",
    specs: { "Display": "1.9\" AMOLED Always-On", "Battery Life": "Up to 5 days", "Water Resistance": "5ATM", "Sensors": "HR, SpO2, GPS", "Compatibility": "iOS & Android" },
    stock: 47
  },
  {
    id: 6, title: "Chrono Watch Ultra", category: "Wearables",
    price: 4999, oldPrice: 5799, rating: 4.8, reviewsCount: 133, isNew: true,
    images: [IMG("photo-1616348436168-de43ad0db179"), IMG("photo-1523275335684-37898b6baf30")],
    desc: "Titanium-cased and built for extremes. Ultra adds dual-frequency GPS, a brighter 3000-nit display, and 36-hour battery life for serious athletes.",
    specs: { "Display": "2.1\" AMOLED 3000-nit", "Battery Life": "36 hours (GPS on)", "Case": "Aerospace Titanium", "Water Resistance": "10ATM", "Compatibility": "iOS & Android" },
    stock: 19
  },
  {
    id: 7, title: "NovaPhone 15 Pro", category: "Smartphones",
    price: 9999, oldPrice: 10999, rating: 4.9, reviewsCount: 512, isNew: true,
    images: [IMG("photo-1526170375885-4d8ecf77b99f"), IMG("photo-1607853202273-797f1c22a38e")],
    desc: "The most powerful NovaPhone yet. A 48MP pro camera system, titanium frame, and the blazing-fast NovaCore A5 chip in your pocket.",
    specs: { "Display": "6.3\" LTPO OLED 120Hz", "Chip": "NovaCore A5", "Storage": "256GB", "Camera": "48MP Triple System", "Battery": "Up to 29h video" },
    stock: 26
  },
  {
    id: 8, title: "NovaPhone 15", category: "Smartphones",
    price: 7999, oldPrice: 8999, rating: 4.7, reviewsCount: 401, isNew: false,
    images: [IMG("photo-1607853202273-797f1c22a38e"), IMG("photo-1526170375885-4d8ecf77b99f")],
    desc: "All the essentials, refined. A gorgeous OLED display, all-day battery, and a dual-camera system that shoots stunning low-light photos.",
    specs: { "Display": "6.1\" OLED 90Hz", "Chip": "NovaCore A4", "Storage": "128GB", "Camera": "48MP Dual System", "Battery": "Up to 26h video" },
    stock: 40
  },
  {
    id: 9, title: "Orbit 360 Mirrorless Camera", category: "Cameras",
    price: 15999, oldPrice: 17999, rating: 4.8, reviewsCount: 97, isNew: false,
    images: [IMG("photo-1502920917128-1aa500764cbd"), IMG("photo-1516035069371-29a1b244cc32")],
    desc: "A full-frame sensor in a body that fits in your hand. Orbit 360 shoots 8K video and locks focus in milliseconds with AI subject tracking.",
    specs: { "Sensor": "33MP Full-Frame", "Video": "8K/30fps, 4K/120fps", "ISO Range": "100–51200", "Stabilization": "5-axis IBIS", "Mount": "Nova-E Mount" },
    stock: 8
  },
  {
    id: 10, title: "Resonate Studio Speaker", category: "Audio",
    price: 3499, oldPrice: 3999, rating: 4.6, reviewsCount: 88, isNew: false,
    images: [IMG("photo-1546435770-a3e426bf472b"), IMG("photo-1608043152269-423dbba4e7e1")],
    desc: "Room-filling sound from a sculptural aluminum enclosure. Resonate uses adaptive room-correction for balanced bass at any volume.",
    specs: { "Output": "120W RMS", "Connectivity": "Wi-Fi, Bluetooth 5.3, AirNova", "Voice Assistant": "Built-in", "Finish": "Anodized Aluminum" },
    stock: 29
  },
  {
    id: 11, title: "DriftPad 11 Tablet", category: "Tablets",
    price: 6499, oldPrice: 7499, rating: 4.7, reviewsCount: 176, isNew: true,
    images: [IMG("photo-1601972602288-3be527b4f18a"), IMG("photo-1585790050230-5dd28404ccb9")],
    desc: "A canvas for your ideas. DriftPad's 11-inch Liquid Retina display and NovaPencil support make it the ultimate portable studio.",
    specs: { "Display": "11\" Liquid Retina 120Hz", "Chip": "NovaCore X1", "Storage": "256GB", "Battery": "Up to 10 hours", "Pencil Support": "Yes (2nd gen)" },
    stock: 33
  },
  {
    id: 12, title: "Vortex Pro Gaming Controller", category: "Gaming",
    price: 899, oldPrice: 1099, rating: 4.5, reviewsCount: 264, isNew: false,
    images: [IMG("photo-1593305841991-05c297ba4575"), IMG("photo-1600861195091-690c92f1d2cb")],
    desc: "Precision engineered for competitive play. Hall-effect thumbsticks, zero drift, and 30-hour battery life keep you in the game longer.",
    specs: { "Sticks": "Hall-Effect (drift-free)", "Battery": "30 hours", "Connectivity": "Bluetooth, USB-C, 2.4GHz", "Compatibility": "PC, Console, Mobile" },
    stock: 61
  },
  {
    id: 13, title: "Keystroke Mechanical Keyboard", category: "Accessories",
    price: 1599, oldPrice: 1899, rating: 4.7, reviewsCount: 145, isNew: false,
    images: [IMG("photo-1526406915894-7bcd65f60845"), IMG("photo-1595225476474-89c9a91cb2ad")],
    desc: "Hot-swappable switches, per-key RGB, and a CNC-milled aluminum frame. Built for programmers and gamers who type for a living.",
    specs: { "Switches": "Hot-swappable Nova Tactile", "Layout": "75%", "Connectivity": "Bluetooth 5.1, USB-C wired", "Backlight": "Per-key RGB" },
    stock: 52
  },
  {
    id: 14, title: "GlideMouse Wireless", category: "Accessories",
    price: 799, oldPrice: 999, rating: 4.6, reviewsCount: 198, isNew: false,
    images: [IMG("photo-1595225476474-89c9a91cb2ad"), IMG("photo-1526406915894-7bcd65f60845")],
    desc: "An ergonomic wireless mouse with an 8K DPI sensor and silent clicks, engineered for 70 hours of use per charge.",
    specs: { "Sensor": "8000 DPI Optical", "Battery": "70 hours", "Connectivity": "Bluetooth, 2.4GHz USB-C", "Buttons": "6 Programmable" },
    stock: 74
  },
  {
    id: 15, title: "Aether Buds Lite", category: "Audio",
    price: 799, oldPrice: 999, rating: 4.3, reviewsCount: 312, isNew: false,
    images: [IMG("photo-1625842206098-1a9b4bd4a0f7"), IMG("photo-1572569511254-d8f925fe2cbb")],
    desc: "The essentials, done right. Aether Buds Lite offers crisp sound and a compact case at a price that doesn't compromise.",
    specs: { "Driver Size": "10mm", "Battery Life": "5h + 20h case", "Connectivity": "Bluetooth 5.2", "Water Resistance": "IPX4" },
    stock: 88
  },
  {
    id: 16, title: "Orbit Mini Action Camera", category: "Cameras",
    price: 3499, oldPrice: 3999, rating: 4.5, reviewsCount: 121, isNew: true,
    images: [IMG("photo-1516035069371-29a1b244cc32"), IMG("photo-1502920917128-1aa500764cbd")],
    desc: "Waterproof to 10m and stabilized for chaos. Orbit Mini shoots crisp 5.3K footage wherever your day takes you.",
    specs: { "Video": "5.3K/60fps", "Waterproof": "10m (no case)", "Stabilization": "HyperSteady 3.0", "Battery": "Up to 100 min" },
    stock: 24
  }
];

const CATEGORIES = [
  { name: "Audio", icon: "fa-headphones", desc: "Headphones & speakers" },
  { name: "Smartphones", icon: "fa-mobile-screen", desc: "Latest NovaPhones" },
  { name: "Laptops", icon: "fa-laptop", desc: "Power & portability" },
  { name: "Wearables", icon: "fa-clock", desc: "Smartwatches & bands" },
  { name: "Cameras", icon: "fa-camera", desc: "Capture every moment" },
  { name: "Tablets", icon: "fa-tablet-screen-button", desc: "Create anywhere" },
  { name: "Gaming", icon: "fa-gamepad", desc: "Play without limits" },
  { name: "Accessories", icon: "fa-keyboard", desc: "Complete your setup" }
];

/* ---------- Helpers ---------- */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function discountPercent(p) {
  if (!p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

/* ---------- Product Card Renderer ---------- */
function renderProductCard(p) {
  const wishlisted = isInWishlist(p.id);
  const discount = discountPercent(p);
  return `
  <div class="product-card reveal" data-id="${p.id}">
    <div class="product-thumb">
      ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : (p.isNew ? `<span class="badge-new">NEW</span>` : "")}
      <button class="wishlist-toggle ${wishlisted ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)" aria-label="Toggle Wishlist">
        <i class="fa-${wishlisted ? "solid" : "regular"} fa-heart"></i>
      </button>
      <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.title}" loading="lazy"></a>
      <div class="quick-add">
        <button class="btn btn-primary btn-block btn-sm" onclick="event.stopPropagation(); addToCart(${p.id}, 1); createRipple(event)">
          <i class="fa-solid fa-cart-plus"></i> Quick Add
        </button>
      </div>
    </div>
    <div class="product-info">
      <span class="product-category">${p.category}</span>
      <a href="product.html?id=${p.id}"><h3 class="product-title">${p.title}</h3></a>
      <div class="product-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} (${p.reviewsCount})</div>
      <div class="product-price">
        <span class="price-new">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
      </div>
    </div>
  </div>`;
}

function renderProductGrid(list, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <i class="fa-solid fa-box-open"></i>
        <h3>No products found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>`;
    return;
  }
  el.innerHTML = list.map(renderProductCard).join("");
  if (typeof observeReveal === "function") observeReveal();
}

function renderCategoryCards(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = CATEGORIES.map((c, i) => `
    <a href="products.html?category=${encodeURIComponent(c.name)}" class="category-card reveal reveal-delay-${(i % 4) + 1}">
      <div class="cat-icon"><i class="fa-solid ${c.icon}"></i></div>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </a>`).join("");
  if (typeof observeReveal === "function") observeReveal();
}
