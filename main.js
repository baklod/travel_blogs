// ── NAVIGATION ──
const nav = document.querySelector("nav");
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

const setMenuOpen = (isOpen) => {
  if (!navLinks || !hamburger || !nav) return;
  navLinks.classList.toggle("open", isOpen);
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
  nav.classList.toggle("menu-open", isOpen);
};

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 60);
  const btn = document.getElementById("backToTop");
  if (btn) btn.style.display = window.scrollY > 400 ? "flex" : "none";
});

hamburger?.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 640) setMenuOpen(false);
});

// ── PAGE ROUTING ──
function showPage(pageId) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.querySelectorAll("[data-page]").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-page]");
  if (el) {
    e.preventDefault();
    showPage(el.dataset.page);
  }
});

// ── BLOG FILTER ──
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".blog-card").forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

// ── NEWSLETTER ──
document
  .querySelector(".newsletter-form")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();
    const input = this.querySelector("input");
    const msg = document.querySelector(".newsletter-msg");
    if (input.value.trim()) {
      msg.textContent = "✓ Thank you! You're now on the list.";
      input.value = "";
    } else {
      msg.textContent = "Please enter a valid email address.";
    }
    setTimeout(() => {
      if (msg) msg.textContent = "";
    }, 4000);
  });

// ── CONTACT FORM ──
document
  .getElementById("contactForm")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = document.getElementById("formMsg");
    const fields = this.querySelectorAll("input[required], textarea[required]");
    let valid = true;
    fields.forEach((f) => {
      if (!f.value.trim()) valid = false;
    });
    if (valid) {
      msg.className = "form-msg success";
      msg.textContent = "✓ Message sent! I'll get back to you within 2 days.";
      this.reset();
    } else {
      msg.className = "form-msg error";
      msg.textContent = "Please fill in all required fields.";
    }
    setTimeout(() => {
      msg.className = "form-msg";
      msg.textContent = "";
    }, 5000);
  });

// ── COMMENT FORM ──
function initComments() {
  document
    .getElementById("commentForm")
    ?.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = this.querySelector("#commenterName").value.trim();
      const text = this.querySelector("#commentText").value.trim();
      if (!name || !text) return;
      const list = document.getElementById("commentList");
      const initials = name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
      const colors = ["#2e5d4b", "#c8a882", "#4a7c6f", "#8b6a3e"];
      const color = colors[list.children.length % colors.length];
      const now = new Date().toLocaleDateString("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      const item = document.createElement("div");
      item.className = "comment-item";
      item.innerHTML = `
      <div class="comment-avatar" style="background:${color}">${initials}</div>
      <div class="comment-body">
        <strong>${name}</strong><time> · ${now}</time>
        <p>${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
      </div>`;
      list.prepend(item);
      this.reset();
      list.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
}

// ── BACK TO TOP ──
document.getElementById("backToTop")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── INIT ──
window.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initComments();
  showPage("home");
});
