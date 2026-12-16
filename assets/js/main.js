/* ==========================================================
   محور التمكين — main.js
   ========================================================== */

/* ----------------------------------------------------------
   1) Helpers
   ---------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const escBr = (v) => esc(v).replace(/\n/g, "<br>");
const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[name] || window.ICONS.star}</svg>`;
const toArabicDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const safeUrl = (u) => (/^(https?:|mailto:|tel:)/i.test(String(u || "").trim()) ? String(u).trim() : "#");

/* Deep-merge saved content over defaults so new fields always have a value */
function mergeContent(base, over) {
  if (Array.isArray(base)) return Array.isArray(over) ? over : base;
  if (base && typeof base === "object") {
    const out = { ...base };
    if (over && typeof over === "object") {
      for (const k of Object.keys(over)) out[k] = k in base ? mergeContent(base[k], over[k]) : over[k];
    }
    return out;
  }
  return over ?? base;
}

let CONTENT = window.DEFAULT_CONTENT;
const CACHE_KEY = "mihwar_content_v1";

/* ----------------------------------------------------------
   2) Load content from the control panel (Supabase), with cache
   ---------------------------------------------------------- */
async function fetchRemoteContent() {
  const { SUPABASE_URL, SUPABASE_KEY } = window.SITE_CONFIG || {};
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/mihwar_site_content?id=eq.1&select=data,updated_at`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return rows[0] || null;
  } catch { return null; }
}

function loadCachedContent() {
  const { SUPABASE_URL } = window.SITE_CONFIG || {};
  if (!SUPABASE_URL) return;
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (c && c.data) CONTENT = mergeContent(window.DEFAULT_CONTENT, c.data);
  } catch { /* ignore */ }
}

/* ----------------------------------------------------------
   3) Render
   ---------------------------------------------------------- */
let revealIO;
function observeReveals() {
  $$(".reveal:not(.is-visible)").forEach((el) => {
    if (revealIO) revealIO.observe(el); else el.classList.add("is-visible");
  });
}

function renderContent() {
  const C = CONTENT;

  $$("[data-c]").forEach((el) => { el.innerHTML = escBr(get(C, el.dataset.c)); });

  $("#heroChips").innerHTML = (C.hero.chips || []).filter(Boolean).map((t) => `<li>${esc(t)}</li>`).join("");

  $("#aboutCards").innerHTML = (C.about.cards || []).map((c, i) => `
    <article class="value-card reveal">
      <span class="value-num">${toArabicDigits(String(i + 1).padStart(2, "0"))}</span>
      <h3>${esc(c.title)}</h3>
      <p>${escBr(c.text)}</p>
    </article>`).join("");

  $("#servicesGrid").innerHTML = (C.services.items || []).map((s, i) => `
    <article class="service-card reveal" style="transition-delay:${(i % 4) * 70}ms">
      <div class="service-icon">${icon(s.icon)}</div>
      <h3>${esc(s.title)}</h3>
      <p>${escBr(s.desc)}</p>
      <ul>${(s.points || []).filter(Boolean).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      <button type="button" class="service-cta" data-service="${esc(s.title)}">اطلب هذه الخدمة</button>
    </article>`).join("");

  const steps = C.process.steps || [];
  const stepsEl = $("#steps");
  stepsEl.style.setProperty("--cols", Math.max(1, Math.min(steps.length, 4)));
  stepsEl.innerHTML = steps.map((s, i) => `
    <li class="step reveal">
      <span class="step-num">${toArabicDigits(i + 1)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${escBr(s.text)}</p>
    </li>`).join("");

  $("#features").innerHTML = (C.why.features || []).map((f) => `
    <article class="feature reveal">
      ${icon(f.icon)}
      <h3>${esc(f.title)}</h3>
      <p>${escBr(f.text)}</p>
    </article>`).join("");

  $("#faqList").innerHTML = (C.faq.items || []).map((f) => `
    <details class="faq-item reveal">
      <summary>${esc(f.q)}</summary>
      <p>${escBr(f.a)}</p>
    </details>`).join("");

  const select = $("#fService");
  const current = select.value;
  select.innerHTML = '<option value="">اختر الخدمة</option>' +
    (C.services.items || []).map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`).join("") +
    '<option value="خدمة أخرى">خدمة أخرى</option>';
  select.value = current;

  // contact info
  const ct = C.contact;
  const wa = `https://wa.me/${String(ct.whatsapp || "").replace(/\D/g, "")}`;
  const map = {
    phone: { text: ct.phoneDisplay || ct.phone, href: `tel:${String(ct.phone || "").replace(/[^\d+]/g, "")}` },
    whatsapp: { text: ct.phoneDisplay || ct.whatsapp, href: wa },
    email: { text: ct.email, href: `mailto:${ct.email}` },
    address: { text: ct.address, href: safeUrl(ct.mapUrl) },
    hours: { text: ct.hours },
  };
  $$("[data-contact]").forEach((el) => {
    const v = map[el.dataset.contact];
    el.textContent = v.text || "—";
    if (v.href && el.tagName === "A") el.href = v.href;
  });
  $("#waFloat").href = wa;
  $("#year").textContent = new Date().getFullYear();

  observeReveals();
}

function initServiceActions() {
  const grid = $("#servicesGrid");
  const select = $("#fService");
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".service-cta");
    if (!btn) return;
    select.value = btn.dataset.service;
    select.closest(".field").classList.remove("has-error");
    $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => $("#fName").focus({ preventScroll: true }), 700);
  });
  grid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".service-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

/* ----------------------------------------------------------
   4) Scroll-driven intro (frame sequence on canvas)
   ---------------------------------------------------------- */
function initIntro() {
  const FRAME_COUNT = 192;
  const VIDEO_END = 0.78;          // portion of the intro scroll used by the video
  const src = (i) => `assets/frames/f_${String(i + 1).padStart(3, "0")}.webp`;

  const intro = $(".intro");
  const stage = $(".stage");
  const canvas = $("#introCanvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const caption = $("#introCaption");
  const message = $("#introMessage");
  const screenUI = $("#screenUI");
  const shade = $("#stageShade");
  const loadBar = $("#loadBar");

  const frames = new Array(FRAME_COUNT);
  let loaded = 0;
  let current = 0;      // smoothed progress
  let target = 0;
  let lastDrawn = -1;
  let lastScale = -1;
  let w = 0, h = 0;

  if (reduceMotion) {
    intro.style.height = "100vh";
    caption.style.display = "none";
    message.style.display = "none";
  }

  // Load order: first frame, then coarse-to-fine so scrubbing works early
  const order = [];
  const seen = new Set();
  const push = (i) => { if (i < FRAME_COUNT && !seen.has(i)) { seen.add(i); order.push(i); } };
  if (reduceMotion) push(FRAME_COUNT - 1);
  else {
    push(0); push(FRAME_COUNT - 1);
    [32, 16, 8, 4, 2, 1].forEach((step) => { for (let i = 0; i < FRAME_COUNT; i += step) push(i); });
  }

  let cursor = 0;
  const loadNext = () => {
    if (cursor >= order.length) return;
    const i = order[cursor++];
    const img = new Image();
    img.decoding = "async";
    img.onload = img.onerror = () => {
      if (img.naturalWidth) frames[i] = img;
      loaded++;
      loadBar.style.width = `${(loaded / order.length) * 100}%`;
      if (loaded === order.length) loadBar.parentElement.classList.add("is-done");
      if (i === order[0]) stage.classList.add("is-ready");
      lastDrawn = -1; // a closer frame may now be available
      requestDraw();
      loadNext();
    };
    img.src = src(i);
  };
  for (let k = 0; k < 6; k++) loadNext(); // 6 parallel requests

  const nearestLoaded = (i) => {
    if (frames[i]) return i;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  };

  // Horizontal focal point for cover-cropping on narrow (portrait) screens:
  // keeps the logo, then the monitor, in view.
  const focusX = (t) => {
    if (t < 0.3) return 0.44;
    if (t < 0.62) return lerp(0.44, 0.64, smooth(0.3, 0.62, t));
    return lerp(0.64, 0.5, smooth(0.62, 0.85, t));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = stage.clientWidth; h = stage.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingQuality = "high";
    lastDrawn = -1;
    requestDraw();
  };

  const draw = (p) => {
    const t = reduceMotion ? 1 : clamp(p / VIDEO_END);
    const idx = Math.round(t * (FRAME_COUNT - 1));
    const n = nearestLoaded(idx);
    // gentle extra push-in once we're "inside" the screen
    const scale = 1 + smooth(VIDEO_END - 0.04, 1, p) * 0.06;
    if (n < 0 || (n === lastDrawn && Math.abs(scale - lastScale) < 0.0005)) return;
    const img = frames[n];
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = Math.max(w / iw, h / ih) * scale;
    const dw = iw * s, dh = ih * s;
    const fx = focusX(t);
    const dx = clamp(w / 2 - dw * fx, w - dw, 0);
    const dy = (h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawn = n; lastScale = scale;
  };

  const updateOverlays = (p) => {
    if (reduceMotion) {
      screenUI.style.opacity = 1;
      screenUI.style.visibility = "visible";
      screenUI.classList.add("is-on");
      shade.style.opacity = 0;
      return;
    }
    const capOut = smooth(0.02, 0.1, p);
    caption.style.opacity = 1 - capOut;
    caption.style.transform = `translateY(${-capOut * 30}px)`;

    const msg = smooth(0.2, 0.28, p) * (1 - smooth(0.5, 0.58, p));
    message.style.opacity = msg;
    message.style.transform = `translateY(${(1 - smooth(0.2, 0.3, p)) * 24}px)`;

    shade.style.opacity = 1 - smooth(0.55, 0.68, p);

    // the camera reaches the plain screen at ~87% of the video (p ≈ 0.68)
    const ui = smooth(0.66, 0.74, p);
    screenUI.style.opacity = ui;
    screenUI.style.visibility = ui > 0.01 ? "visible" : "hidden";
    screenUI.classList.toggle("is-on", p > 0.69);
  };

  const readTarget = () => {
    const total = intro.offsetHeight - stage.clientHeight;
    target = total > 0 ? clamp((window.scrollY - intro.offsetTop) / total) : 1;
  };

  let rafId = 0;
  function requestDraw() { if (!rafId) rafId = requestAnimationFrame(tick); }
  function tick() {
    rafId = 0;
    current = reduceMotion ? target : lerp(current, target, 0.14);
    if (Math.abs(target - current) < 0.0005) current = target;
    draw(current);
    updateOverlays(current);
    if (current !== target) requestDraw();
  }

  readTarget();
  current = target;
  resize();
  window.addEventListener("scroll", () => { readTarget(); requestDraw(); }, { passive: true });
  window.addEventListener("resize", () => { readTarget(); resize(); });
}

/* ----------------------------------------------------------
   5) Header, nav, reveal, steps line, floating button
   ---------------------------------------------------------- */
function initChrome() {
  const header = $("#siteHeader");
  const intro = $(".intro");
  const toggle = $("#menuToggle");
  const waFloat = $("#waFloat");
  const steps = $("#steps");

  const onScroll = () => {
    const introEnd = intro.offsetTop + intro.offsetHeight - window.innerHeight;
    header.classList.toggle("is-solid", window.scrollY > introEnd - 10);
    waFloat.classList.toggle("is-visible", window.scrollY > introEnd - window.innerHeight * 0.3);

    const r = steps.getBoundingClientRect();
    const prog = clamp((window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.5));
    steps.style.setProperty("--line", prog.toFixed(3));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // mobile menu
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  };
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#mainNav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // reveal on view
  revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  observeReveals();

  // active nav link
  const links = $$("#mainNav a[href^='#']");
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navIO.observe(s));
}

/* ----------------------------------------------------------
   6) Contact form → WhatsApp
   ---------------------------------------------------------- */
function initForm() {
  const form = $("#contactForm");
  const setError = (input, msg) => {
    const field = input.closest(".field");
    field.classList.toggle("has-error", !!msg);
    $(".field-error", field).textContent = msg || "";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.name.value.trim();
    const phone = f.phone.value.replace(/[^\d+٠-٩]/g, "");
    const service = f.service.value;
    const message = f.message.value.trim();

    let ok = true;
    if (name.length < 2) { setError(f.name, "فضلًا اكتب اسمك."); ok = false; } else setError(f.name);
    if (phone.replace(/\D/g, "").length < 9 && phone.replace(/[^٠-٩]/g, "").length < 9) {
      setError(f.phone, "فضلًا اكتب رقم جوال صحيح."); ok = false;
    } else setError(f.phone);
    if (!service) { setError(f.service, "فضلًا اختر الخدمة."); ok = false; } else setError(f.service);
    if (!ok) { $(".has-error input, .has-error select", form)?.focus(); return; }

    const text = [
      "السلام عليكم، أرغب في طلب خدمة من محور التمكين:",
      `• الاسم: ${name}`,
      `• الجوال: ${phone}`,
      `• الخدمة: ${service}`,
      message ? `• التفاصيل: ${message}` : "",
    ].filter(Boolean).join("\n");

    const waNum = String(CONTENT.contact.whatsapp || "").replace(/\D/g, "");
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });

  $$("input, select", form).forEach((el) => el.addEventListener("input", () => setError(el)));
}

/* ---------------------------------------------------------- */
loadCachedContent();
renderContent();
initServiceActions();
initIntro();
initChrome();
initForm();

fetchRemoteContent().then((row) => {
  if (!row || !row.data) return;
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(row)); } catch { /* ignore */ }
  CONTENT = mergeContent(window.DEFAULT_CONTENT, row.data);
  renderContent();
});
