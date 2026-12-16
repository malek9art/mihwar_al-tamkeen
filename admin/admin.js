/* ==========================================================
   لوحة التحكم — محور التمكين
   تحفظ محتوى الموقع كاملًا (JSON) في جدول mihwar_site_content على Supabase.
   ========================================================== */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const ICONS = window.ICONS;
  const DEFAULTS = window.DEFAULT_CONTENT;
  const { SUPABASE_URL, SUPABASE_KEY } = window.SITE_CONFIG || {};
  const ONLINE = Boolean(SUPABASE_URL && SUPABASE_KEY && window.supabase);
  const sb = ONLINE ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const set = (o, p, v) => {
    const ks = p.split(".");
    const last = ks.pop();
    const t = ks.reduce((a, k) => (a[k] ??= {}), o);
    t[last] = v;
  };
  function merge(base, over) {
    if (Array.isArray(base)) return Array.isArray(over) ? over : clone(base);
    if (base && typeof base === "object") {
      const out = clone(base);
      if (over && typeof over === "object") for (const k of Object.keys(over)) out[k] = k in base ? merge(base[k], over[k]) : over[k];
      return out;
    }
    return over ?? base;
  }

  /* ---------- Section schema ---------- */
  const T = (k, label, extra = {}) => ({ k, label, type: "text", ...extra });
  const A = (k, label, extra = {}) => ({ k, label, type: "textarea", ...extra });
  const LINES = (k, label, hint) => ({ k, label, type: "lines", hint: hint || "كل سطر = عنصر واحد" });
  const LIST = (k, label, itemLabel, fields, titleKey, blank) => ({ k, label, type: "list", itemLabel, fields, titleKey, blank });

  const SECTIONS = [
    {
      id: "contact", icon: "chat", label: "معلومات التواصل",
      desc: "تظهر في قسم «تواصل معنا» وزر واتساب ونموذج الطلب.",
      panels: [{
        title: "بيانات التواصل",
        grid: true,
        fields: [
          T("contact.phoneDisplay", "رقم الهاتف كما يظهر للزائر", { hint: "مثال: 050 123 4567" }),
          T("contact.phone", "رقم الهاتف للاتصال", { dir: "ltr", hint: "بالصيغة الدولية مثل ‎+966501234567" }),
          T("contact.whatsapp", "رقم واتساب", { dir: "ltr", hint: "أرقام فقط بالصيغة الدولية بدون + مثل 966501234567" }),
          T("contact.email", "البريد الإلكتروني", { dir: "ltr", inputType: "email" }),
          T("contact.address", "العنوان"),
          T("contact.mapUrl", "رابط الموقع على الخريطة", { dir: "ltr", inputType: "url", hint: "انسخ رابط مشاركة الموقع من خرائط Google" }),
          T("contact.hours", "ساعات العمل"),
        ],
      }],
    },
    {
      id: "hero", icon: "home", label: "الواجهة الرئيسية",
      desc: "النصوص التي تظهر فوق فيديو المكتب وداخل شاشة الكمبيوتر.",
      panels: [
        { title: "أثناء حركة الكاميرا", fields: [
          T("intro.caption", "العبارة الترحيبية أسفل المكتب"),
          T("intro.messageEyebrow", "العنوان الصغير للعبارة الثانية"),
          A("intro.messageTitle", "العبارة الثانية", { hint: "استخدم سطرًا جديدًا لتقسيم العبارة" }),
        ] },
        { title: "داخل الشاشة", fields: [
          T("hero.eyebrow", "السطر الصغير أعلى العنوان"),
          T("hero.title", "العنوان الرئيسي"),
          T("hero.titleAccent", "الجزء الملوّن من العنوان"),
          A("hero.sub", "الوصف"),
          T("hero.ctaPrimary", "نص الزر الأساسي"),
          T("hero.ctaSecondary", "نص الزر الثاني"),
          LINES("hero.chips", "الكلمات أسفل الأزرار", "كل سطر = كلمة واحدة"),
        ] },
      ],
    },
    {
      id: "about", icon: "building", label: "من نحن",
      panels: [
        { title: "النص", fields: [
          T("about.eyebrow", "عنوان القسم الصغير"),
          A("about.title", "العنوان"),
          A("about.lead", "الفقرة الأولى (بارزة)"),
          A("about.body", "الفقرة الثانية"),
        ] },
        { title: "البطاقات", fields: [
          LIST("about.cards", "", "بطاقة", [T("title", "العنوان"), A("text", "النص")], "title", { title: "", text: "" }),
        ] },
      ],
    },
    {
      id: "services", icon: "stamp", label: "الخدمات",
      desc: "أضف أو عدّل أو رتّب الخدمات. تظهر أيضًا تلقائيًا في قائمة نموذج الطلب.",
      panels: [
        { title: "رأس القسم", fields: [
          T("services.eyebrow", "عنوان القسم الصغير"),
          A("services.title", "العنوان"),
          A("services.desc", "الوصف"),
        ] },
        { title: "قائمة الخدمات", fields: [
          LIST("services.items", "", "خدمة", [
            { k: "icon", label: "الأيقونة", type: "icon" },
            T("title", "اسم الخدمة"),
            A("desc", "وصف مختصر"),
            LINES("points", "بنود الخدمة"),
          ], "title", { icon: "star", title: "خدمة جديدة", desc: "", points: [] }),
        ] },
      ],
    },
    {
      id: "process", icon: "route", label: "كيف نعمل",
      panels: [
        { title: "رأس القسم", fields: [T("process.eyebrow", "عنوان القسم الصغير"), A("process.title", "العنوان")] },
        { title: "الخطوات", fields: [
          LIST("process.steps", "", "خطوة", [T("title", "العنوان"), A("text", "النص")], "title", { title: "", text: "" }),
        ] },
      ],
    },
    {
      id: "why", icon: "shield", label: "لماذا نحن",
      panels: [
        { title: "رأس القسم", fields: [
          T("why.eyebrow", "عنوان القسم الصغير"),
          A("why.title", "العنوان"),
          A("why.desc", "الوصف"),
          T("why.cta", "نص الزر"),
        ] },
        { title: "المميزات", fields: [
          LIST("why.features", "", "ميزة", [
            { k: "icon", label: "الأيقونة", type: "icon" },
            T("title", "العنوان"),
            A("text", "النص"),
          ], "title", { icon: "star", title: "", text: "" }),
        ] },
      ],
    },
    {
      id: "faq", icon: "list", label: "الأسئلة الشائعة",
      panels: [
        { title: "رأس القسم", fields: [T("faq.eyebrow", "عنوان القسم الصغير"), T("faq.title", "العنوان")] },
        { title: "الأسئلة", fields: [
          LIST("faq.items", "", "سؤال", [T("q", "السؤال"), A("a", "الإجابة")], "q", { q: "", a: "" }),
        ] },
      ],
    },
    {
      id: "contactText", icon: "laptop", label: "نصوص التواصل والتذييل",
      panels: [
        { title: "قسم تواصل معنا", fields: [
          T("contactSection.eyebrow", "عنوان القسم الصغير"),
          A("contactSection.title", "العنوان"),
          A("contactSection.desc", "الوصف"),
          T("contactSection.formTitle", "عنوان النموذج"),
          T("contactSection.formNote", "ملاحظة أسفل عنوان النموذج"),
        ] },
        { title: "التذييل", fields: [T("footer.tagline", "العبارة بجانب الشعار")] },
      ],
    },
    { id: "account", icon: "lock", label: "الحساب والنسخ الاحتياطي", custom: true },
  ];

  /* ---------- State ---------- */
  let data = clone(DEFAULTS);
  let savedSnapshot = JSON.stringify(data);
  let current = SECTIONS[0].id;
  let user = null;

  const isDirty = () => JSON.stringify(data) !== savedSnapshot;

  /* ---------- UI helpers ---------- */
  function el(tag, attrs = {}, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat()) if (c != null) n.append(c);
    return n;
  }
  const svg = (name) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = ICONS[name] || ICONS.star; // icons are static, trusted markup
    return s;
  };
  const UI_ICONS = {
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    fold: '<path d="M4 12h16"/>',
  };
  const uiSvg = (name) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.innerHTML = UI_ICONS[name];
    return s;
  };

  let toastTimer;
  function toast(msg, kind = "") {
    const t = $("#toast");
    t.textContent = msg;
    t.className = `toast show ${kind}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.className = "toast"), 3200);
  }

  function updateStatus(extra) {
    const bar = $("#statusBar");
    const dirty = isDirty();
    $("#saveBtn").disabled = ONLINE ? !dirty : false;
    bar.classList.toggle("dirty", dirty);
    if (extra) bar.textContent = extra;
    else if (dirty) bar.textContent = "● لديك تغييرات غير محفوظة";
    else bar.textContent = ONLINE ? "كل التغييرات محفوظة" : "وضع بدون قاعدة بيانات: استخدم «تنزيل ملف المحتوى» لحفظ نسخة";
  }

  /* ---------- Field builders ---------- */
  function fieldInput(def, obj, key) {
    const val = obj[key];
    const label = el("span", {}, def.label, def.hint ? el("small", { class: "hint", text: ` — ${def.hint}` }) : null);

    if (def.type === "textarea") {
      const ta = el("textarea", { rows: 3, dir: def.dir });
      ta.value = val ?? "";
      ta.addEventListener("input", () => { obj[key] = ta.value; onChange(); });
      return el("label", { class: "fld" }, label, ta);
    }
    if (def.type === "lines") {
      const ta = el("textarea", { rows: 4 });
      ta.value = (val || []).join("\n");
      ta.addEventListener("input", () => {
        obj[key] = ta.value.split("\n").map((s) => s.trim()).filter(Boolean);
        onChange();
      });
      return el("label", { class: "fld" }, label, ta);
    }
    if (def.type === "icon") {
      const wrap = el("div", { class: "icon-pick", role: "group", "aria-label": def.label });
      for (const name of Object.keys(ICONS)) {
        const b = el("button", {
          type: "button",
          title: window.ICON_NAMES[name] || name,
          "aria-label": window.ICON_NAMES[name] || name,
          "aria-pressed": String(val === name),
          onclick: () => {
            obj[key] = name;
            wrap.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            onChange();
          },
        }, svg(name));
        wrap.append(b);
      }
      return el("div", { class: "fld" }, label, wrap);
    }
    const inp = el("input", { type: def.inputType || "text", dir: def.dir });
    inp.value = val ?? "";
    inp.addEventListener("input", () => { obj[key] = inp.value; onChange(); });
    return el("label", { class: "fld" }, label, inp);
  }

  function listField(def) {
    const arr = get(data, def.k) || [];
    set(data, def.k, arr);
    const box = el("div", { class: "list" });

    const draw = () => {
      box.replaceChildren();
      arr.forEach((item, i) => {
        const titleEl = el("span", { class: "item-title", text: item[def.titleKey] || `${def.itemLabel} ${i + 1}` });
        const node = el("div", { class: "item" + (arr.length > 3 ? " collapsed" : "") });
        const head = el("div", { class: "item-head" },
          el("span", { class: "item-num", text: String(i + 1) }),
          titleEl,
          el("div", { class: "item-tools" },
            el("button", { type: "button", class: "icon-btn", title: "تحريك لأعلى", "aria-label": "تحريك لأعلى", disabled: i === 0,
              onclick: (e) => { e.stopPropagation(); [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; draw(); onChange(); } }, uiSvg("up")),
            el("button", { type: "button", class: "icon-btn", title: "تحريك لأسفل", "aria-label": "تحريك لأسفل", disabled: i === arr.length - 1,
              onclick: (e) => { e.stopPropagation(); [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; draw(); onChange(); } }, uiSvg("down")),
            el("button", { type: "button", class: "icon-btn danger", title: "حذف", "aria-label": `حذف ${def.itemLabel}`,
              onclick: (e) => {
                e.stopPropagation();
                if (!confirm(`حذف ${def.itemLabel} «${item[def.titleKey] || i + 1}»؟`)) return;
                arr.splice(i, 1); draw(); onChange();
              } }, uiSvg("trash")),
          ));
        head.style.cursor = "pointer";
        head.addEventListener("click", () => node.classList.toggle("collapsed"));
        const body = el("div", { class: "item-body" });
        for (const f of def.fields) {
          const field = fieldInput(f, item, f.k);
          if (f.k === def.titleKey) field.addEventListener("input", () => { titleEl.textContent = item[def.titleKey] || `${def.itemLabel} ${i + 1}`; });
          body.append(field);
        }
        node.append(head, body);
        box.append(node);
      });
    };
    draw();

    const add = el("button", { type: "button", class: "btn btn-sm add-btn", onclick: () => {
      arr.push(clone(def.blank));
      draw();
      const last = box.lastElementChild;
      last.classList.remove("collapsed");
      last.scrollIntoView({ behavior: "smooth", block: "center" });
      last.querySelector("input, textarea")?.focus({ preventScroll: true });
      onChange();
    } }, `+ إضافة ${def.itemLabel}`);

    return el("div", { class: "list" }, box, add);
  }

  /* ---------- Sections ---------- */
  function renderNav() {
    const nav = $("#sideNav");
    nav.replaceChildren(...SECTIONS.map((s) =>
      el("button", { type: "button", class: s.id === current ? "active" : "", onclick: () => go(s.id) }, svg(s.icon), s.label)));
  }

  function go(id) {
    current = id;
    renderNav();
    renderSection();
    window.scrollTo({ top: 0 });
  }

  function renderSection() {
    const sec = SECTIONS.find((s) => s.id === current);
    $("#sectionTitle").textContent = sec.label;
    $("#sectionDesc").textContent = sec.desc || "";
    const ed = $("#editor");
    ed.replaceChildren();

    if (sec.custom) return renderAccount(ed);

    for (const p of sec.panels) {
      const panel = el("section", { class: "panel" }, p.title ? el("h2", { text: p.title }) : null);
      const host = p.grid ? el("div", { class: "grid-2" }) : panel;
      for (const f of p.fields) {
        if (f.type === "list") { host.append(listField(f)); continue; }
        const ks = f.k.split(".");
        const last = ks.pop();
        const parent = ks.reduce((a, k) => (a[k] ??= {}), data);
        host.append(fieldInput(f, parent, last));
      }
      if (p.grid) panel.append(host);
      ed.append(panel);
    }
  }

  function renderAccount(ed) {
    if (ONLINE && user) {
      const pw1 = el("input", { type: "password", dir: "ltr", autocomplete: "new-password" });
      const pw2 = el("input", { type: "password", dir: "ltr", autocomplete: "new-password" });
      ed.append(el("section", { class: "panel" },
        el("h2", { text: "تغيير كلمة المرور" }),
        el("div", { class: "grid-2" },
          el("label", { class: "fld" }, el("span", { text: "كلمة المرور الجديدة" }), pw1),
          el("label", { class: "fld" }, el("span", { text: "تأكيد كلمة المرور" }), pw2)),
        el("button", { type: "button", class: "btn btn-primary", style: "justify-self:start", onclick: async () => {
          if (pw1.value.length < 8) return toast("كلمة المرور يجب ألا تقل عن 8 أحرف", "error");
          if (pw1.value !== pw2.value) return toast("كلمتا المرور غير متطابقتين", "error");
          const { error } = await sb.auth.updateUser({ password: pw1.value });
          if (error) return toast("تعذّر تغيير كلمة المرور", "error");
          pw1.value = pw2.value = "";
          toast("تم تغيير كلمة المرور", "ok");
        } }, "تحديث كلمة المرور")));
    }

    const file = el("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: async () => {
      const f = file.files[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        data = merge(DEFAULTS, parsed);
        onChange();
        toast("تم استيراد المحتوى — راجعه ثم احفظ", "ok");
      } catch { toast("الملف غير صالح", "error"); }
      file.value = "";
    } });

    ed.append(el("section", { class: "panel" },
      el("h2", { text: "النسخ الاحتياطي" }),
      el("p", { class: "muted", text: "نزّل نسخة من المحتوى الحالي، أو استورد نسخة سابقة، أو أعد المحتوى إلى النص الافتراضي." }),
      el("div", { style: "display:flex;flex-wrap:wrap;gap:10px" },
        el("button", { type: "button", class: "btn btn-ghost", onclick: download }, "تنزيل ملف المحتوى"),
        el("button", { type: "button", class: "btn btn-ghost", onclick: () => file.click() }, "استيراد ملف محتوى"),
        el("button", { type: "button", class: "btn btn-ghost", onclick: () => {
          if (!confirm("إعادة كل النصوص إلى المحتوى الافتراضي؟ لن يُحفظ ذلك حتى تضغط «حفظ التغييرات».")) return;
          data = clone(DEFAULTS); onChange(); toast("أُعيد المحتوى الافتراضي — اضغط حفظ لاعتماده");
        } }, "استعادة المحتوى الافتراضي"),
        file)));
  }

  function download() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `mihwar-content-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function onChange() { updateStatus(); }

  /* ---------- Save / load ---------- */
  async function save() {
    if (!ONLINE) { download(); return; }
    const btn = $("#saveBtn");
    btn.disabled = true;
    btn.textContent = "جارٍ الحفظ…";
    const { data: row, error } = await sb.from("mihwar_site_content")
      .upsert({ id: 1, data }, { onConflict: "id" })
      .select("updated_at")
      .single();
    btn.textContent = "حفظ التغييرات";
    if (error) {
      updateStatus();
      return toast(error.code === "42501" ? "ليست لديك صلاحية الحفظ" : "تعذّر الحفظ، حاول مرة أخرى", "error");
    }
    savedSnapshot = JSON.stringify(data);
    updateStatus(`تم الحفظ · ${new Date(row.updated_at).toLocaleString("ar")}`);
    toast("تم حفظ التغييرات وستظهر في الموقع", "ok");
  }

  async function loadContent() {
    const { data: row, error } = await sb.from("mihwar_site_content").select("data, updated_at").eq("id", 1).maybeSingle();
    if (error) { toast("تعذّر تحميل المحتوى", "error"); return; }
    data = merge(DEFAULTS, row?.data);
    savedSnapshot = row ? JSON.stringify(data) : "";
    updateStatus(row ? `آخر تحديث · ${new Date(row.updated_at).toLocaleString("ar")}` :
      "لم يُحفظ محتوى بعد — هذا هو المحتوى الافتراضي، اضغط «حفظ التغييرات» لاعتماده");
  }

  /* ---------- Views ---------- */
  function show(view) {
    for (const id of ["authView", "setupView", "passwordView", "appView"]) $(`#${id}`).hidden = id !== view;
  }

  async function enterApp() {
    show("appView");
    $("#userEmail").textContent = user ? user.email : "وضع بدون قاعدة بيانات";
    $("#logoutBtn").textContent = user ? "تسجيل الخروج" : "خروج";
    $("#saveBtn").textContent = ONLINE ? "حفظ التغييرات" : "تنزيل ملف المحتوى";
    if (ONLINE) await loadContent(); else updateStatus();
    renderNav();
    renderSection();
  }

  /* returns null (not an admin) or the admin row { user_id, must_set_password } */
  async function checkAdmin(u) {
    const { data: row, error } = await sb.from("mihwar_admins").select("user_id, must_set_password").eq("user_id", u.id).maybeSingle();
    return error ? null : row;
  }

  /* After the first login (with the one-time code) the admin must create a password */
  function afterLogin(admin) {
    if (admin.must_set_password) {
      show("passwordView");
      $("#pwEmail").textContent = user.email;
      $("#newPassword").focus();
    } else enterApp();
  }

  function initPasswordForm() {
    const form = $("#passwordForm");
    const msg = $("#passwordMsg");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.textContent = "";
      const p1 = form.elements.password.value;
      const p2 = form.elements.confirm.value;
      if (p1.length < 8) { msg.textContent = "كلمة المرور يجب ألا تقل عن 8 أحرف"; return; }
      if (p1 !== p2) { msg.textContent = "كلمتا المرور غير متطابقتين"; return; }
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      const { error } = await sb.auth.updateUser({ password: p1 });
      if (error) {
        btn.disabled = false;
        msg.textContent = /same|different/i.test(error.message) ? "اختر كلمة مرور مختلفة عن رمز الدخول الأول"
          : /weak|short|characters/i.test(error.message) ? "كلمة المرور ضعيفة، اختر كلمة أقوى"
          : "تعذّر حفظ كلمة المرور، حاول مرة أخرى";
        return;
      }
      const { error: rpcError } = await sb.rpc("mihwar_password_set");
      btn.disabled = false;
      if (rpcError) { msg.textContent = "حُفظت كلمة المرور لكن تعذّر إكمال الإعداد، أعد تحميل الصفحة"; return; }
      form.reset();
      toast("تم إنشاء كلمة المرور، استخدمها في المرات القادمة", "ok");
      enterApp();
    });
    $("#pwLogout").addEventListener("click", async () => { await sb.auth.signOut(); location.reload(); });
  }

  async function init() {
    $("#saveBtn").addEventListener("click", save);
    $("#logoutBtn").addEventListener("click", async () => {
      if (isDirty() && !confirm("لديك تغييرات غير محفوظة. هل تريد الخروج؟")) return;
      if (sb) await sb.auth.signOut();
      location.reload();
    });
    window.addEventListener("beforeunload", (e) => { if (ONLINE && isDirty()) { e.preventDefault(); e.returnValue = ""; } });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); if (!$("#appView").hidden) save(); }
    });

    if (!ONLINE) {
      show("setupView");
      $("#offlineBtn").addEventListener("click", enterApp);
      return;
    }

    const form = $("#loginForm");
    const msg = $("#loginMsg");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.textContent = "";
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      const { data: res, error } = await sb.auth.signInWithPassword({
        email: form.email.value.trim(),
        password: form.password.value,
      });
      btn.disabled = false;
      if (error) {
        msg.textContent = /invalid/i.test(error.message) ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : "تعذّر تسجيل الدخول، حاول مرة أخرى";
        return;
      }
      const admin = await checkAdmin(res.user);
      if (!admin) {
        await sb.auth.signOut();
        msg.textContent = "هذا الحساب ليست لديه صلاحية إدارة الموقع";
        return;
      }
      user = res.user;
      afterLogin(admin);
    });
    initPasswordForm();

    const { data: { session } } = await sb.auth.getSession();
    const admin = session ? await checkAdmin(session.user) : null;
    if (admin) { user = session.user; afterLogin(admin); }
    else show("authView");
  }

  init();
})();
