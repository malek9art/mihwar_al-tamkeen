/* ==========================================================
   محور التمكين — main.js
   ========================================================== */

/* ----------------------------------------------------------
   1) بيانات التواصل — عدّلها هنا فقط
   ---------------------------------------------------------- */
const CONFIG = {
  // رقم الهاتف كما يُتصل به (بالصيغة الدولية) وكما يُعرض للزائر
  phone: "+966500000000",           // TODO: ضع رقم المكتب
  phoneDisplay: "050 000 0000",     // TODO
  // رقم واتساب بالصيغة الدولية بدون + أو أصفار بادئة
  whatsapp: "966500000000",         // TODO
  email: "info@example.com",        // TODO
  address: "المدينة — الحي — الشارع", // TODO
  mapUrl: "https://maps.google.com", // TODO: رابط موقع المكتب على خرائط Google
  hours: "الأحد – الخميس · ٨:٠٠ ص – ٨:٠٠ م", // TODO
};

/* ----------------------------------------------------------
   2) الخدمات — أضف أو عدّل الخدمات هنا
   ---------------------------------------------------------- */
const ICONS = {
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  building: '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5.8"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 .5 4.5-5a2 2 0 0 1 3 3l-5 4.5.5 8L14 22l-2.5-7.5"/><path d="M7 17l-3 1 1-3"/>',
  car: '<path d="M5 16V12l2-5h10l2 5v4"/><path d="M3 16h18v3H3zM5 12h14"/><circle cx="7.5" cy="16" r="0.5"/><circle cx="16.5" cy="16" r="0.5"/>',
  stamp: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/><path d="m10 9-2 2 2 2M14 9l2 2-2 2"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
};

const SERVICES = [
  {
    icon: "person",
    title: "خدمات الأفراد والجوازات",
    desc: "إنجاز معاملات الأفراد والأسرة بسرعة ودون عناء المراجعة.",
    items: ["إصدار وتجديد الجوازات", "تجديد الهوية والإقامة", "تأشيرات الخروج والعودة"],
  },
  {
    icon: "building",
    title: "خدمات المنشآت والسجلات",
    desc: "تأسيس منشأتك ومتابعة سجلاتها وتراخيصها باحترافية.",
    items: ["إصدار وتجديد السجل التجاري", "الرخص البلدية", "اشتراكات الغرفة التجارية"],
  },
  {
    icon: "team",
    title: "خدمات العمالة والموارد البشرية",
    desc: "إدارة ملفات العمالة ومتطلباتها النظامية بدقة.",
    items: ["نقل الخدمات ورخص العمل", "تحديث بيانات العمالة", "خدمات التأمينات الاجتماعية"],
  },
  {
    icon: "plane",
    title: "التأشيرات والاستقدام",
    desc: "متابعة طلبات التأشيرات والاستقدام من التقديم حتى الإصدار.",
    items: ["تأشيرات العمل والزيارة", "طلبات الاستقدام", "متابعة حالة الطلبات"],
  },
  {
    icon: "car",
    title: "خدمات المرور",
    desc: "معاملات المركبات ورخص القيادة في وقت قياسي.",
    items: ["تجديد رخصة القيادة والاستمارة", "نقل ملكية المركبات", "الاستعلام عن المخالفات"],
  },
  {
    icon: "stamp",
    title: "التوثيق والترجمة",
    desc: "توثيق مستنداتك وترجمتها بما يناسب متطلبات الجهات.",
    items: ["ترجمة الوثائق الرسمية", "تصديق الشهادات والعقود", "إصدار الوكالات"],
  },
  {
    icon: "laptop",
    title: "الخدمات الإلكترونية",
    desc: "نساعدك في التعامل مع المنصات الحكومية الإلكترونية.",
    items: ["إنشاء وتفعيل الحسابات", "تقديم الطلبات الإلكترونية", "الاستعلامات وطباعة الوثائق"],
  },
  {
    icon: "route",
    title: "تعقيب ومتابعة المعاملات",
    desc: "نراجع الجهات نيابةً عنك ونتابع معاملتك حتى تكتمل.",
    items: ["مراجعة الجهات الحكومية", "متابعة المعاملات المتعثرة", "استشارات في الإجراءات"],
  },
];

/* ---------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----------------------------------------------------------
   3) Render services + contact info
   ---------------------------------------------------------- */
function renderServices() {
  const grid = $("#servicesGrid");
  const select = $("#fService");
  grid.innerHTML = SERVICES.map((s, i) => `
    <article class="service-card reveal" style="transition-delay:${(i % 4) * 70}ms">
      <div class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon]}</svg></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <ul>${s.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      <button type="button" class="service-cta" data-service="${s.title}">اطلب هذه الخدمة</button>
    </article>`).join("");

  select.insertAdjacentHTML("beforeend",
    SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join("") +
    '<option value="خدمة أخرى">خدمة أخرى</option>');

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

function renderContact() {
  const wa = `https://wa.me/${CONFIG.whatsapp}`;
  const map = {
    phone: { text: CONFIG.phoneDisplay, href: `tel:${CONFIG.phone}` },
    whatsapp: { text: CONFIG.phoneDisplay, href: wa },
    email: { text: CONFIG.email, href: `mailto:${CONFIG.email}` },
    address: { text: CONFIG.address, href: CONFIG.mapUrl },
    hours: { text: CONFIG.hours },
  };
  $$("[data-config]").forEach((el) => {
    const v = map[el.dataset.config];
    if (!v) return;
    el.textContent = v.text;
    if (v.href && el.tagName === "A") el.href = v.href;
    if (el.dataset.config === "phone" || el.dataset.config === "whatsapp") el.setAttribute("dir", "ltr");
  });
  $("#waFloat").href = wa;
  $("#year").textContent = new Date().getFullYear();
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
    if (t < 0.4) return 0.42;
    if (t < 0.75) return lerp(0.42, 0.6, smooth(0.4, 0.75, t));
    return lerp(0.6, 0.5, smooth(0.75, 1, t));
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
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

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

    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });

  $$("input, select", form).forEach((el) => el.addEventListener("input", () => setError(el)));
}

/* ---------------------------------------------------------- */
renderServices();
renderContact();
initIntro();
initChrome();
initForm();
