/* =========================================================
   NOVASTORE — CART.JS
   Cart + Wishlist logic backed by localStorage
   ========================================================= */

const CART_KEY = "novastore_cart";
const WISHLIST_KEY = "novastore_wishlist";
const SHIPPING_FLAT = 12;
const FREE_SHIPPING_THRESHOLD = 500;

/* ---------- Cart Storage ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateNavBadges();
}

function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
  showToast(`${product.title} added to cart`, "success");
  if (typeof renderCartPage === "function" && document.getElementById("cart-items-list")) renderCartPage();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
  showToast("Item removed from cart", "error");
  if (document.getElementById("cart-items-list")) renderCartPage();
}

function changeCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
  if (document.getElementById("cart-items-list")) renderCartPage();
}

function setCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, Number(qty) || 1);
  saveCart(cart);
  if (document.getElementById("cart-items-list")) renderCartPage();
}

function cartSubtotal() {
  return getCart().reduce((sum, item) => {
    const p = getProductById(item.id);
    return p ? sum + p.price * item.qty : sum;
  }, 0);
}

function cartShipping() {
  const sub = cartSubtotal();
  if (sub === 0) return 0;
  return sub >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
}

function cartTotal() {
  return cartSubtotal() + cartShipping();
}

/* ---------- Wishlist Storage ---------- */
function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }
  catch { return []; }
}
function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  updateNavBadges();
}
function isInWishlist(productId) {
  return getWishlist().includes(productId);
}
function toggleWishlist(productId, btnEl) {
  let list = getWishlist();
  const product = getProductById(productId);
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    showToast(`${product.title} removed from wishlist`, "error");
    if (btnEl) { btnEl.classList.remove("active"); btnEl.querySelector("i").className = "fa-regular fa-heart"; }
  } else {
    list.push(productId);
    showToast(`${product.title} added to wishlist`, "success");
    if (btnEl) { btnEl.classList.add("active"); btnEl.querySelector("i").className = "fa-solid fa-heart"; }
  }
  saveWishlist(list);
  if (document.getElementById("wishlist-items-grid")) renderWishlistPage();
}
function removeFromWishlist(productId) {
  const list = getWishlist().filter(id => id !== productId);
  saveWishlist(list);
  if (document.getElementById("wishlist-items-grid")) renderWishlistPage();
}
function moveToCart(productId) {
  addToCart(productId, 1);
  removeFromWishlist(productId);
}

/* ---------- Render: Cart Page ---------- */
function renderCartPage() {
  const listEl = document.getElementById("cart-items-list");
  const emptyEl = document.getElementById("cart-empty");
  const layoutEl = document.getElementById("cart-layout");
  if (!listEl) return;

  const cart = getCart();
  if (!cart.length) {
    if (layoutEl) layoutEl.style.display = "none";
    if (emptyEl) emptyEl.style.display = "block";
    return;
  }
  if (layoutEl) layoutEl.style.display = "grid";
  if (emptyEl) emptyEl.style.display = "none";

  listEl.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return "";
    return `
    <div class="cart-item">
      <img src="${p.images[0]}" alt="${p.title}">
      <div class="cart-item-details">
        <div class="cart-item-title">${p.title}</div>
        <div class="cart-item-cat">${p.category}</div>
      </div>
      <div class="cart-item-price">${formatPrice(p.price)}</div>
      <div class="qty-selector">
        <button onclick="changeCartQty(${p.id}, -1)" aria-label="Decrease quantity">−</button>
        <input type="text" value="${item.qty}" readonly>
        <button onclick="changeCartQty(${p.id}, 1)" aria-label="Increase quantity">+</button>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart(${p.id})" aria-label="Remove item"><i class="fa-solid fa-trash"></i></button>
    </div>`;
  }).join("");

  updateCartSummary();
}

function updateCartSummary() {
  const sub = cartSubtotal();
  const ship = cartShipping();
  const total = cartTotal();
  const subEl = document.getElementById("summary-subtotal");
  const shipEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");
  if (subEl) subEl.textContent = formatPrice(sub);
  if (shipEl) shipEl.textContent = ship === 0 ? "Free" : formatPrice(ship);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

/* ---------- Render: Wishlist Page ---------- */
function renderWishlistPage() {
  const gridEl = document.getElementById("wishlist-items-grid");
  const emptyEl = document.getElementById("wishlist-empty");
  if (!gridEl) return;

  const list = getWishlist();
  if (!list.length) {
    gridEl.style.display = "none";
    if (emptyEl) emptyEl.style.display = "block";
    return;
  }
  gridEl.style.display = "grid";
  if (emptyEl) emptyEl.style.display = "none";

  gridEl.innerHTML = list.map(id => {
    const p = getProductById(id);
    if (!p) return "";
    const discount = discountPercent(p);
    return `
    <div class="product-card">
      <div class="product-thumb">
        ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : ""}
        <button class="wishlist-toggle active" onclick="removeFromWishlist(${p.id}); renderWishlistPage();" aria-label="Remove from wishlist">
          <i class="fa-solid fa-heart"></i>
        </button>
        <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.title}"></a>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <a href="product.html?id=${p.id}"><h3 class="product-title">${p.title}</h3></a>
        <div class="product-price">
          <span class="price-new">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
        </div>
      </div>
      <div class="product-footer-actions">
        <button class="btn btn-primary btn-sm" onclick="moveToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i> Move to Cart</button>
        <button class="btn btn-outline btn-sm" onclick="removeFromWishlist(${p.id}); renderWishlistPage();"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`;
  }).join("");
}

/* ---------- Init on relevant pages ---------- */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-items-list")) renderCartPage();
  if (document.getElementById("wishlist-items-grid")) renderWishlistPage();

  const promoBtn = document.getElementById("apply-promo");
  if (promoBtn) {
    promoBtn.addEventListener("click", () => {
      const input = document.getElementById("promo-input");
      if (input.value.trim().toUpperCase() === "NOVA10") {
        showToast("Promo code applied! 10% off", "success");
      } else {
        showToast("Invalid promo code", "error");
      }
    });
  }
});
