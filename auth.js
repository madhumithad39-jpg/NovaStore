/* =========================================================
   NOVASTORE — AUTH.JS
   Login / Register / Checkout validation (client-side demo)
   ========================================================= */

const USERS_KEY = "novastore_users";
const SESSION_KEY = "novastore_session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
}
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }

function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function setFieldError(groupEl, message) {
  groupEl.classList.add("error");
  const errEl = groupEl.querySelector(".field-error");
  if (errEl) errEl.textContent = message;
}
function clearFieldError(groupEl) { groupEl.classList.remove("error"); }

/* ---------- Password visibility toggle ---------- */
document.addEventListener("click", (e) => {
  const toggle = e.target.closest(".toggle-pass");
  if (!toggle) return;
  const input = toggle.parentElement.querySelector("input");
  const isPass = input.type === "password";
  input.type = isPass ? "text" : "password";
  toggle.innerHTML = isPass ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
});

/* ---------- Password Strength Meter ---------- */
function evaluatePasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0-4
}
function renderPasswordStrength(pw) {
  const bars = document.querySelectorAll("#pw-strength .bar");
  const label = document.getElementById("pw-strength-label");
  if (!bars.length) return;
  const score = evaluatePasswordStrength(pw);
  const colors = ["#ef4444", "#ef4444", "#f59e0b", "#3b82f6", "#10b981"];
  const labels = ["Too weak", "Weak", "Fair", "Good", "Strong"];
  bars.forEach((bar, i) => {
    bar.style.background = i < score ? colors[score] : "var(--border)";
  });
  if (label) {
    label.textContent = pw.length ? labels[score] : "";
    label.style.color = colors[score];
  }
}

/* ---------- Register Form ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    const pwInput = document.getElementById("reg-password");
    pwInput?.addEventListener("input", () => renderPasswordStrength(pwInput.value));

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById("reg-name");
      const email = document.getElementById("reg-email");
      const password = document.getElementById("reg-password");
      const confirm = document.getElementById("reg-confirm");
      const terms = document.getElementById("reg-terms");

      [name, email, password, confirm].forEach(f => clearFieldError(f.closest(".form-group")));

      if (name.value.trim().length < 2) { setFieldError(name.closest(".form-group"), "Please enter your full name"); valid = false; }
      if (!isValidEmail(email.value)) { setFieldError(email.closest(".form-group"), "Please enter a valid email address"); valid = false; }
      if (password.value.length < 8) { setFieldError(password.closest(".form-group"), "Password must be at least 8 characters"); valid = false; }
      if (confirm.value !== password.value || !confirm.value) { setFieldError(confirm.closest(".form-group"), "Passwords do not match"); valid = false; }
      if (terms && !terms.checked) { showToast("Please accept the Terms & Conditions", "error"); valid = false; }

      if (!valid) return;

      const users = getUsers();
      if (users.some(u => u.email === email.value)) {
        setFieldError(email.closest(".form-group"), "An account with this email already exists");
        return;
      }
      users.push({ name: name.value.trim(), email: email.value, password: password.value });
      saveUsers(users);
      localStorage.setItem(SESSION_KEY, JSON.stringify({ name: name.value.trim(), email: email.value }));
      showToast("Account created successfully! Welcome to NovaStore.", "success");
      setTimeout(() => { window.location.href = "index.html"; }, 1200);
    });
  }

  /* ---------- Login Form ---------- */
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      const email = document.getElementById("login-email");
      const password = document.getElementById("login-password");
      [email, password].forEach(f => clearFieldError(f.closest(".form-group")));

      if (!isValidEmail(email.value)) { setFieldError(email.closest(".form-group"), "Please enter a valid email address"); valid = false; }
      if (!password.value) { setFieldError(password.closest(".form-group"), "Please enter your password"); valid = false; }
      if (!valid) return;

      const users = getUsers();
      const user = users.find(u => u.email === email.value && u.password === password.value);
      if (!user) {
        showToast("Invalid email or password", "error");
        return;
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
      showToast(`Welcome back, ${user.name.split(" ")[0]}!`, "success");
      setTimeout(() => { window.location.href = "index.html"; }, 1000);
    });
  }

  /* Social login buttons — UI only */
  document.querySelectorAll(".social-auth button").forEach(btn => {
    btn.addEventListener("click", () => showToast("Social login is a UI demo in this build", "error"));
  });

  /* Forgot password — UI only */
  const forgotLink = document.getElementById("forgot-password");
  if (forgotLink) {
    forgotLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Password reset link sent (demo only)", "success");
    });
  }

  /* ---------- Checkout Form ---------- */
  initCheckoutPage();
});

/* ---------- Checkout Logic ---------- */
function initCheckoutPage() {
  const checkoutForm = document.getElementById("checkout-form");
  if (!checkoutForm) return;

  renderCheckoutSummary();

  // Payment method switching
  document.querySelectorAll(".payment-option").forEach(opt => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".payment-option").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      opt.querySelector('input[type="radio"]').checked = true;
      const cardFields = document.getElementById("card-detail-fields");
      if (cardFields) cardFields.classList.toggle("show", opt.dataset.method === "card");
    });
  });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const requiredFields = checkoutForm.querySelectorAll("[required]");
    let valid = true;
    requiredFields.forEach(f => {
      const group = f.closest(".form-group");
      if (!group) return;
      clearFieldError(group);
      if (!f.value.trim()) { setFieldError(group, "This field is required"); valid = false; }
    });

    const email = document.getElementById("ship-email");
    if (email && email.value && !isValidEmail(email.value)) {
      setFieldError(email.closest(".form-group"), "Please enter a valid email address");
      valid = false;
    }

    if (!getCart().length) {
      showToast("Your cart is empty", "error");
      return;
    }

    if (!valid) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    // Simulate order placement
    const orderId = "NS-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("order-id-display").textContent = orderId;
    document.getElementById("success-modal").classList.add("show");
    localStorage.setItem(CART_KEY, JSON.stringify([]));
    updateNavBadges();
  });

  const closeModalBtn = document.getElementById("close-success-modal");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => { window.location.href = "index.html"; });
  }
}

function renderCheckoutSummary() {
  const el = document.getElementById("checkout-mini-cart");
  if (!el) return;
  const cart = getCart();
  if (!cart.length) {
    el.innerHTML = `<p style="color:var(--text-dim); font-size:0.9rem;">Your cart is empty.</p>`;
  } else {
    el.innerHTML = cart.map(item => {
      const p = getProductById(item.id);
      if (!p) return "";
      return `
      <div class="mini-cart-item">
        <img src="${p.images[0]}" alt="${p.title}">
        <div>
          <div class="name">${p.title}</div>
          <div class="qty">Qty: ${item.qty}</div>
        </div>
        <div class="price">${formatPrice(p.price * item.qty)}</div>
      </div>`;
    }).join("");
  }
  document.getElementById("checkout-subtotal").textContent = formatPrice(cartSubtotal());
  const ship = cartShipping();
  document.getElementById("checkout-shipping").textContent = ship === 0 ? "Free" : formatPrice(ship);
  document.getElementById("checkout-total").textContent = formatPrice(cartTotal());
}

/* ---------- Nav auth state (login/logout label) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  document.querySelectorAll(".auth-nav-link").forEach(el => {
    if (session) {
      el.innerHTML = `<i class="fa-solid fa-circle-user"></i>`;
      el.setAttribute("title", session.name);
      el.setAttribute("href", "#");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        if (confirm("Log out of NovaStore?")) {
          localStorage.removeItem(SESSION_KEY);
          window.location.href = "index.html";
        }
      });
    }
  });
});
