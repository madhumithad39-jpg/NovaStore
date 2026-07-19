/* =========================================================
   NOVASTORE — APP.JS
   Shared UI: navigation, theme, toasts, animations, utilities
   ========================================================= */

/* ---------- Loading Screen ---------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 500);
  }
});

/* ---------- Navbar scroll + mobile menu ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
    toggleBackToTop();
  });

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      hamburger.innerHTML = mobileMenu.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
    mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }

  initDarkMode();
  updateNavBadges();
  observeReveal();
  initBackToTop();
  initNewsletterForm();
  initCountdown();
  highlightActiveNav();
});

/* ---------- Dark / Light Mode Toggle ---------- */
function initDarkMode() {
  const toggle = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("novastore_theme");
  if (saved === "light") {
    document.body.classList.add("light-mode");
    if (toggle) toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem("novastore_theme", isLight ? "light" : "dark");
      toggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
  }
}

/* ---------- Highlight active nav link ---------- */
function highlightActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
    const href = a.getAttribute("href")?.split("?")[0];
    if (href === page) a.classList.add("active");
  });
}

/* ---------- Scroll Reveal ---------- */
let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
function toggleBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  btn.classList.toggle("show", window.scrollY > 480);
}

/* ---------- Toast Notifications ---------- */
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const icon = type === "success" ? "fa-circle-check" : type === "error" ? "fa-circle-exclamation" : "fa-circle-info";
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("leaving");
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}

/* ---------- Button Ripple Effect ---------- */
function createRipple(e) {
  const btn = e.currentTarget || e.target.closest(".btn");
  if (!btn) return;
  const circle = document.createElement("span");
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const rect = btn.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${(e.clientX || rect.left + rect.width / 2) - rect.left - diameter / 2}px`;
  circle.style.top = `${(e.clientY || rect.top + rect.height / 2) - rect.top - diameter / 2}px`;
  circle.classList.add("ripple");
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.appendChild(circle);
  setTimeout(() => circle.remove(), 650);
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (btn) createRipple(e);
});

/* ---------- Typing Effect (Hero) ---------- */
function initTypingEffect(elementId, words, speed = 90, pause = 1500) {
  const el = document.getElementById(elementId);
  if (!el) return;
  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const word = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, pause);
        return;
      }
    } else {
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? speed / 2 : speed);
  }
  tick();
}

/* ---------- Countdown (Offer Banner) ---------- */
function initCountdown() {
  const el = document.getElementById("countdown");
  if (!el) return;
  let target = localStorage.getItem("novastore_offer_end");
  if (!target || Number(target) < Date.now()) {
    target = Date.now() + 1000 * 60 * 60 * 26; // 26 hours from first visit
    localStorage.setItem("novastore_offer_end", target);
  }
  target = Number(target);

  function update() {
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

/* ---------- Newsletter Form ---------- */
function initNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (!input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    showToast("You're subscribed! Welcome to NovaStore.", "success");
    form.reset();
  });
}

/* ---------- Update cart / wishlist badge counts (called from cart.js too) ---------- */
function updateNavBadges() {
  const cart = getCart();
  const wishlist = getWishlist();
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll(".cart-badge").forEach(b => {
    b.textContent = cartCount;
    b.style.display = cartCount > 0 ? "flex" : "none";
  });
  document.querySelectorAll(".wishlist-badge").forEach(b => {
    b.textContent = wishlist.length;
    b.style.display = wishlist.length > 0 ? "flex" : "none";
  });
}

/* ---------- Smooth scroll for in-page anchors ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href");
  if (id.length > 1) {
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

/* ---------- Parallax decorative background ---------- */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".parallax-bg span").forEach((el, i) => {
    const speed = 0.15 + i * 0.05;
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});
