"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Sticky header shadow */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Mobile menu */
const burger = $("#burger");
const nav = $("#nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));

/* Toast */
const toast = $("#toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* Shade picker */
const bullet = $("#bullet");
const blob = $("#blob");
const shadeName = $("#shadeName");
$$(".swatch").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".swatch").forEach(b => {
      b.classList.remove("is-active");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-checked", "true");
    const color = btn.dataset.color;
    bullet.style.background = color;
    blob.style.background = color;
    shadeName.textContent = btn.dataset.name;
    document.documentElement.style.setProperty("--accent", color);
  });
});

/* Cart */
let count = 0;
const cartCount = $("#cartCount");
$$(".add").forEach(btn => {
  btn.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
    cartCount.classList.add("bump");
    setTimeout(() => cartCount.classList.remove("bump"), 200);
    showToast(`«${btn.dataset.name}» себетке қосылды`);
  });
});
$("#cartBtn").addEventListener("click", () => {
  showToast(count ? `Себетте ${count} өнім бар` : "Себет бос");
});

/* Reviews slider */
const slides = $$(".slide");
const dotsWrap = $("#dots");
let current = 0, timer;
slides.forEach((_, i) => {
  const d = document.createElement("button");
  d.className = "dot";
  d.setAttribute("aria-label", `Пікір ${i + 1}`);
  d.addEventListener("click", () => { go(i); restart(); });
  dotsWrap.appendChild(d);
});
const dots = $$(".dot");
function go(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("is-active", n === current));
  dots.forEach((d, n) => d.classList.toggle("is-active", n === current));
}
function restart() {
  clearInterval(timer);
  timer = setInterval(() => go(current + 1), 5000);
}
go(0);
restart();

/* Subscribe form */
const form = $("#form");
const email = $("#email");
const msg = $("#formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  msg.textContent = ok ? "Рақмет! Промокод поштаңызға жіберіледі ✨" : "Дұрыс email енгізіңіз";
  if (ok) form.reset();
});

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("visible");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});
