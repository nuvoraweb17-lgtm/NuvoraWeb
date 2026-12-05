/* =========================================================
   NUVORA WEB — kit das demonstrações
   Carrinho, agendamento, assistentes em etapas, simulação de
   WhatsApp e de checkout, galeria, roteador de páginas e a
   faixa comercial da NUVORA. Nenhum dado sai do navegador.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const NV = Object.assign({ whatsapp: "5500000000000", mensagemPadrao: "Olá, NUVORA WEB! Quero um site profissional." }, window.NUVORA_CONFIG || {});

  /* ---------- ícones ---------- */
  const ICONS = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.1 0L3.5 4.4a1.5 1.5 0 0 0 0 2.1L6 9M2 12h20v3a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5Z"/>',
    car: '<path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    tooth: '<path d="M12 5.5c-1.5-1-3-2-5-1.5S3.5 6.5 4 9.5c.4 2.2 1.4 3.4 1.8 6 .4 2.6 1 5.5 2.7 5.5 2 0 1.6-5 3.5-5s1.5 5 3.5 5c1.7 0 2.3-2.9 2.7-5.5.4-2.6 1.4-3.8 1.8-6 .5-3-1-5-3-5.5S13.5 4.5 12 5.5Z"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    fire: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'
  };
  const icon = (n, cls = "ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  /* ---------- imagens otimizadas ---------- */
  const isUnsplash = (id) => /^(flagged\/)?photo-/.test(id);
  function imgUrl(id, w) { return isUnsplash(id) ? `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70&w=${w}` : id; }
  function img(id, o = {}) {
    const w = o.w || 800, alt = esc(o.alt || ""), sizes = o.sizes || "100vw";
    let set = "";
    if (isUnsplash(id)) set = `srcset="${[Math.round(w * 0.5), w, Math.round(w * 1.6)].map((x) => `${imgUrl(id, x)} ${x}w`).join(", ")}" sizes="${sizes}"`;
    return `<img src="${imgUrl(id, w)}" ${set} alt="${alt}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }
  const photo = (id, o = {}) => `<div class="photo ${o.cls || ""}">${o.tag ? `<span class="tag">${esc(o.tag)}</span>` : ""}${img(id, o)}</div>`;
  document.addEventListener("error", (e) => { if (e.target && e.target.tagName === "IMG") e.target.classList.add("off"); }, true);

  /* ---------- armazenamento seguro ---------- */
  const store = {
    get(k, d) { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignora */ } }
  };

  /* ---------- aviso rápido ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = icon("check") + `<span>${esc(msg)}</span>`;
    toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- camadas (gaveta, modal, galeria) ---------- */
  const layers = []; let overlay;
  function getOverlay() {
    if (!overlay) { overlay = document.createElement("div"); overlay.className = "overlay"; document.body.appendChild(overlay); overlay.addEventListener("click", closeTop); }
    return overlay;
  }
  function syncLayers() { getOverlay().classList.toggle("open", layers.some((l) => l.dim)); document.documentElement.style.overflow = layers.length ? "hidden" : ""; }
  function closeTop() { const l = layers[layers.length - 1]; if (l) l.close(); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTop(); });
  function pushLayer(layer) { layers.push(layer); syncLayers(); }
  function popLayer(layer) { const i = layers.indexOf(layer); if (i > -1) layers.splice(i, 1); syncLayers(); }

  function modal(content, o = {}) {
    const m = document.createElement("div");
    m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    if (o.label) m.setAttribute("aria-label", o.label);
    m.innerHTML = `<div class="modal-box ${o.flush ? "flush" : ""}" style="--mw:${o.width || 560}px"><button class="modal-x" type="button" aria-label="Fechar">${icon("x")}</button><div class="modal-content"></div></div>`;
    const body = $(".modal-content", m);
    if (typeof content === "string") body.innerHTML = content; else body.appendChild(content);
    document.body.appendChild(m);
    const last = document.activeElement;
    const layer = {
      dim: true, el: m, body,
      set(html) { body.innerHTML = html; $(".modal-box", m).scrollTop = 0; },
      close() { if (layer.closed) return; layer.closed = true; m.classList.remove("open"); popLayer(layer); setTimeout(() => m.remove(), 350); if (o.onClose) o.onClose(); if (last && last.focus) last.focus({ preventScroll: true }); }
    };
    $(".modal-x", m).addEventListener("click", layer.close);
    pushLayer(layer);
    requestAnimationFrame(() => { m.classList.add("open"); $(".modal-x", m).focus({ preventScroll: true }); });
    return layer;
  }

  /* ---------- validação e máscaras ---------- */
  function maskPhone(input) {
    input.addEventListener("input", () => {
      let v = input.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
      else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
      else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
      else if (v.length) v = "(" + v;
      input.value = v;
    });
  }
  function maskCep(input) {
    input.addEventListener("input", () => { let v = input.value.replace(/\D/g, "").slice(0, 8); if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5); input.value = v; });
  }
  function validate(root) {
    let first = null;
    $$("[required]", root).forEach((el) => {
      const field = el.closest(".field"); const err = field && $(".err", field);
      let msg = "";
      const val = (el.value || "").trim();
      if (!val) msg = el.dataset.msg || "Preencha este campo.";
      else if (el.type === "email" && !/^\S+@\S+\.\S+$/.test(val)) msg = "Informe um e-mail válido.";
      else if (el.type === "tel" && val.replace(/\D/g, "").length < 10) msg = "Informe um telefone com DDD.";
      else if (el.dataset.cep !== undefined && val.replace(/\D/g, "").length !== 8) msg = "Informe um CEP com 8 números.";
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
      if (msg && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  const field = (name, label, o = {}) => {
    const id = "f-" + name + "-" + Math.random().toString(36).slice(2, 6);
    const req = o.optional ? "" : "required";
    const val = o.value ? `value="${esc(o.value)}"` : "";
    let control;
    if (o.type === "textarea") control = `<textarea id="${id}" name="${name}" ${req} placeholder="${esc(o.ph || "")}">${esc(o.value || "")}</textarea>`;
    else if (o.type === "select") control = `<select id="${id}" name="${name}" ${req}><option value="">Selecione</option>${o.options.map((x) => `<option ${o.value === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
    else control = `<input id="${id}" name="${name}" type="${o.type || "text"}" ${req} ${val} placeholder="${esc(o.ph || "")}" ${o.type === "tel" ? 'inputmode="tel" autocomplete="tel"' : ""} ${o.cep ? 'data-cep inputmode="numeric"' : ""} ${o.auto ? `autocomplete="${o.auto}"` : ""}>`;
    return `<div class="field ${o.full ? "full" : ""}"><label for="${id}">${esc(label)}${o.optional ? ' <span class="muted">(opcional)</span>' : ""}</label>${control}<span class="err"></span></div>`;
  };
  function bindMasks(root) { $$('input[type="tel"]', root).forEach(maskPhone); $$("input[data-cep]", root).forEach(maskCep); }
  const formData = (root) => { const o = {}; $$("input[name],select[name],textarea[name]", root).forEach((el) => { o[el.name] = el.value.trim(); }); return o; };

  /* ---------- simulação de WhatsApp ---------- */
  function waSim(o) {
    const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const initials = (o.business || "Loja").split(" ").map((w) => w[0]).slice(0, 2).join("");
    return modal(`
      <h3 class="h3" style="margin-bottom:6px">Pedido pronto para o WhatsApp</h3>
      <p class="muted" style="font-size:14.5px;margin-bottom:16px">Veja a mensagem que o cliente enviaria para ${esc(o.business)}.</p>
      <div class="wa-sim"><div class="wa-top"><span class="avatar" style="--g:linear-gradient(135deg,#25D366,#128C7E)">${esc(initials)}</span><div><b>${esc(o.business)}</b><small>online</small></div></div>
      <div class="wa-body"><div class="bubble">${esc(o.message).replace(/\*([^*\n]+)\*/g, "<b>$1</b>")}<time>${hora}</time></div></div></div>
      <div class="notice" style="margin-top:16px">${icon("info")}<span><b>Simulação.</b> Em um site real, este botão abriria o WhatsApp da empresa com a mensagem pronta. Nenhuma mensagem foi enviada e nenhum pedido foi registrado.</span></div>
      <div class="row" style="margin-top:16px"><button class="btn btn-block" type="button" data-close>${esc(o.doneLabel || "Concluir demonstração")}</button></div>`,
      { width: 480, label: "Simulação de pedido pelo WhatsApp", onClose: o.onClose });
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-close]");
    if (c) { const m = c.closest(".modal"); const l = layers.find((x) => x.el === m); if (l) l.close(); }
  });

  /* ---------- assistente em etapas ---------- */
  function wizard(root, o) {
    const state = o.state || {};
    let i = 0;
    function render() {
      const step = o.steps[i];
      const last = i === o.steps.length - 1;
      root.innerHTML = `<div class="wizard">
        <div class="steps-bar" aria-hidden="true">${o.steps.map((_, k) => `<i class="${k <= i ? "done" : ""}"></i>`).join("")}</div>
        <div class="step-title"><h3>${esc(step.title)}</h3><span>Etapa ${i + 1} de ${o.steps.length}</span></div>
        <div class="step-body fade-in">${step.render(state)}</div>
        <p class="err" role="alert" style="color:#d92d4b;font-size:14px;margin:0" hidden></p>
        <div class="wiz-actions">${i > 0 ? `<button class="btn btn-outline" type="button" data-back>${icon("left")}Voltar</button>` : "<span></span>"}
          <button class="btn" type="button" data-next>${esc(last ? (o.finishLabel || "Confirmar") : "Continuar")}</button></div></div>`;
      const body = $(".step-body", root);
      bindMasks(body);
      if (step.bind) step.bind(body, state, render);
      const back = $("[data-back]", root); if (back) back.addEventListener("click", () => { i--; render(); scrollUp(); });
      $("[data-next]", root).addEventListener("click", () => {
        const errEl = $("p.err", root);
        if (step.form && !validate(body)) return;
        if (step.form) Object.assign(state, formData(body));
        const v = step.valid ? step.valid(state) : true;
        if (v !== true) { errEl.textContent = v || "Escolha uma opção para continuar."; errEl.hidden = false; return; }
        if (last) { root.innerHTML = `<div class="fade-in">${o.onFinish(state)}</div>`; bindRestart(); scrollUp(); return; }
        i++; render(); scrollUp();
      });
    }
    function scrollUp() {
      const box = root.closest(".modal-box");
      if (box) { const y = root.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 12; if (y < box.scrollTop) box.scrollTop = Math.max(0, y); return; }
      const r = root.getBoundingClientRect(); if (r.top < 110) window.scrollBy({ top: r.top - 120, behavior: "smooth" });
    }
    function bindRestart() { const r = $("[data-restart]", root); if (r) r.addEventListener("click", () => { for (const k in state) delete state[k]; Object.assign(state, o.initial ? o.initial() : {}); i = 0; render(); }); }
    if (o.initial) Object.assign(state, o.initial());
    render();
    return { state, go(n) { i = n; render(); }, render };
  }
  const opt = (attrs, main, sub, side, on) => `<button type="button" class="opt" aria-pressed="${on ? "true" : "false"}" ${attrs}><span class="o-main"><b>${main}</b>${sub ? `<span>${sub}</span>` : ""}</span>${side ? `<span class="o-side">${side}</span>` : ""}</button>`;
  function pick(body, sel, cb, multi) {
    $$(sel, body).forEach((b) => b.addEventListener("click", () => {
      if (!multi) $$(sel, body).forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", multi && b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      cb(b);
    }));
  }

  /* ---------- datas e horários ---------- */
  const WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  function nextDays(n, closed = [0]) {
    const out = []; const d = new Date(); d.setHours(0, 0, 0, 0);
    for (let k = 0; out.length < n && k < 60; k++) {
      const x = new Date(d); x.setDate(d.getDate() + k);
      out.push({ iso: x.toISOString().slice(0, 10), wd: WD[x.getDay()], day: x.getDate(), mon: MONTHS[x.getMonth()], closed: closed.includes(x.getDay()), today: k === 0 });
    }
    return out;
  }
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  function slotsFor(dayIso, seed, slots) {
    const now = new Date(); const isToday = dayIso === new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return slots.map((t) => {
      const [hh, mm] = t.split(":").map(Number);
      const past = isToday && (hh * 60 + mm) <= now.getHours() * 60 + now.getMinutes() + 30;
      const taken = hash(dayIso + seed + t) % 4 === 0;
      return { t, off: past || taken };
    });
  }
  const fmtDay = (iso) => { const d = new Date(iso + "T12:00:00"); return `${WD[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`; };
  function dateTimeStep(o) {
    return {
      title: o.title || "Escolha o dia e o horário",
      render: (s) => {
        const days = nextDays(o.days || 14, o.closed || [0]);
        if (!s.day) { const f = days.find((d) => !d.closed && slotsFor(d.iso, o.seed ? o.seed(s) : "", o.slots).some((x) => !x.off)); s.day = f && f.iso; }
        return `<div class="label" style="margin-bottom:8px">Dia</div>
          <div class="days">${days.map((d) => `<button type="button" class="day" data-day="${d.iso}" aria-pressed="${s.day === d.iso}" ${d.closed ? "disabled" : ""}><small>${d.today ? "hoje" : d.wd}</small><b>${d.day}</b><small>${d.mon}</small></button>`).join("")}</div>
          <div class="label" style="margin:16px 0 8px">Horário${o.slotNote ? ` <span class="muted" style="font-weight:400">${esc(o.slotNote)}</span>` : ""}</div>
          <div class="slots" data-slots></div>`;
      },
      bind: (body, s) => {
        const fill = () => {
          const list = slotsFor(s.day, (o.seed ? o.seed(s) : "") , o.slots);
          if (s.time && list.find((x) => x.t === s.time && x.off)) s.time = null;
          $("[data-slots]", body).innerHTML = list.map((x) => `<button type="button" class="slot" data-t="${x.t}" aria-pressed="${s.time === x.t}" ${x.off ? "disabled" : ""}>${x.t}</button>`).join("") || '<p class="muted">Sem horários neste dia.</p>';
          pick(body, ".slot", (b) => { s.time = b.dataset.t; });
        };
        pick(body, ".day", (b) => { s.day = b.dataset.day; s.time = null; fill(); });
        fill();
      },
      valid: (s) => (s.day && s.time ? true : "Escolha um dia e um horário disponíveis.")
    };
  }

  /* ---------- agendamento ---------- */
  function booking(root, o) {
    const steps = [];
    steps.push({
      title: o.serviceTitle || "Escolha o serviço",
      render: (s) => `<div class="opts">${o.services.map((x) => opt(`data-id="${x.id}"`, esc(x.name), esc([x.dur, x.desc].filter(Boolean).join(" · ")), x.price != null ? (typeof x.price === "number" ? money(x.price) : esc(x.price)) : "", (s.services || []).includes(x.id))).join("")}</div>${o.multi ? '<p class="muted" style="font-size:13px;margin-top:8px">Você pode escolher mais de um serviço.</p>' : ""}`,
      bind: (body, s) => pick(body, ".opt", (b) => {
        const id = b.dataset.id; s.services = s.services || [];
        if (o.multi) s.services = b.getAttribute("aria-pressed") === "true" ? [...new Set([...s.services, id])] : s.services.filter((x) => x !== id);
        else s.services = [id];
      }, o.multi),
      valid: (s) => (s.services && s.services.length ? true : "Escolha pelo menos um serviço.")
    });
    if (o.staff) steps.push({
      title: o.staffTitle || "Escolha o profissional",
      render: (s) => {
        const list = o.staffFilter ? o.staff.filter((p) => o.staffFilter(p, s)) : o.staff;
        return `<div class="opts">${[{ id: "any", name: "Sem preferência", role: "Primeiro horário disponível" }, ...list].map((p) => `<button type="button" class="opt" data-id="${p.id}" aria-pressed="${s.staff === p.id}"><span class="avatar" style="--g:${p.g || "linear-gradient(135deg,#9aa0a6,#5f6368)"}">${p.id === "any" ? icon("sparkle") : esc(p.name.split(" ").map((w) => w[0]).slice(0, 2).join(""))}</span><span class="o-main"><b>${esc(p.name)}</b><span>${esc(p.role || "")}</span></span></button>`).join("")}</div>`;
      },
      bind: (body, s) => pick(body, ".opt", (b) => { s.staff = b.dataset.id; }),
      valid: (s) => (s.staff ? true : "Escolha um profissional ou “Sem preferência”.")
    });
    steps.push(dateTimeStep({ slots: o.slots, closed: o.closed, days: o.days, seed: (s) => (s.staff || "") + (s.services || []).join("") }));
    steps.push({
      title: "Seus dados", form: true,
      render: (s) => `<div class="fgrid">${field("nome", "Nome", { value: s.nome, auto: "name" })}${field("tel", "WhatsApp", { type: "tel", value: s.tel, ph: "(00) 00000-0000" })}${(o.extraFields || []).map((f) => field(f.name, f.label, Object.assign({ value: s[f.name] }, f))).join("")}${field("obs", "Observações", { type: "textarea", optional: true, full: true, value: s.obs })}</div>
        <div class="notice">${icon("info")}<span>Demonstração: os dados digitados não são enviados nem armazenados.</span></div>`
    });
    steps.push({
      title: "Confira e confirme",
      render: (s) => {
        const sv = o.services.filter((x) => s.services.includes(x.id));
        const total = sv.reduce((a, x) => a + (typeof x.price === "number" ? x.price : 0), 0);
        const st = o.staff && (s.staff === "any" ? "Sem preferência" : (o.staff.find((p) => p.id === s.staff) || {}).name);
        return `<div class="summary">
          <div><span>${esc(o.serviceWord || "Serviço")}</span><b>${sv.map((x) => esc(x.name)).join(", ")}</b></div>
          ${st ? `<div><span>${esc(o.staffWord || "Profissional")}</span><b>${esc(st)}</b></div>` : ""}
          <div><span>Data</span><b>${fmtDay(s.day)}</b></div><div><span>Horário</span><b>${s.time}</b></div>
          <div><span>Nome</span><b>${esc(s.nome)}</b></div>
          ${total ? `<div class="total"><span>Total estimado</span><b>${money(total)}</b></div>` : ""}</div>`;
      }
    });
    return wizard(root, {
      steps, finishLabel: o.finishLabel || "Confirmar agendamento",
      initial: () => (o.preselect ? { services: [o.preselect] } : {}),
      onFinish: (s) => `<div class="success"><span class="ok">${icon("check")}</span><h3 class="h3">${esc(o.successTitle || "Agendamento confirmado!")}</h3>
        <p class="muted">${esc(s.nome.split(" ")[0])}, seu horário ficou para <b>${fmtDay(s.day)} às ${s.time}</b>.${o.successNote ? " " + esc(o.successNote) : ""}</p>
        <div class="notice" style="text-align:left">${icon("info")}<span><b>Agendamento simulado.</b> Em um site real, a confirmação chegaria por WhatsApp e o horário ficaria reservado na agenda da empresa.</span></div>
        <button class="btn btn-outline" type="button" data-restart>Fazer outro agendamento</button></div>`
    });
  }

  /* ---------- carrinho ---------- */
  function cart(o) {
    const key = "nv-cart-" + (o.id || location.pathname);
    let items = store.get(key, []);
    let coupon = null;
    const listeners = [];
    const drawer = document.createElement("aside");
    drawer.className = "drawer"; drawer.setAttribute("aria-label", o.title || "Carrinho"); drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `<div class="drawer-head"><h3>${esc(o.title || "Seu carrinho")}</h3><button class="icon-btn" type="button" data-x aria-label="Fechar">${icon("x")}</button></div><div class="drawer-body"></div><div class="drawer-foot"></div>`;
    document.body.appendChild(drawer);
    const layer = { dim: true, close: close };
    function open() { if (layer.isOpen) return; layer.isOpen = true; drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); pushLayer(layer); $("[data-x]", drawer).focus({ preventScroll: true }); }
    function close() { if (!layer.isOpen) return; layer.isOpen = false; drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); popLayer(layer); }
    $("[data-x]", drawer).addEventListener("click", close);
    const count = () => items.reduce((a, x) => a + x.qty, 0);
    const subtotal = () => items.reduce((a, x) => a + x.qty * x.price, 0);
    const discount = () => (coupon ? Math.round(subtotal() * coupon.pct) / 100 : 0);
    function save() { store.set(key, items); render(); listeners.forEach((f) => f()); }
    function render() {
      $$("[data-cart-count]").forEach((b) => { b.textContent = count(); b.classList.toggle("show", count() > 0); });
      const body = $(".drawer-body", drawer), foot = $(".drawer-foot", drawer);
      if (!items.length) {
        body.innerHTML = `<div class="empty">${icon(o.icon || "bag")}<p>${esc(o.emptyText || "Seu carrinho está vazio.")}</p></div>`;
        foot.innerHTML = `<button class="btn btn-outline btn-block" type="button" data-x2>Continuar navegando</button>`;
        $("[data-x2]", foot).addEventListener("click", close); return;
      }
      body.innerHTML = items.map((x, i) => `<div class="ci">${photo(x.img, { w: 160, alt: x.name })}<div><b>${esc(x.name)}</b>${x.variant ? `<small>${esc(x.variant)}</small>` : ""}<button class="rm" type="button" data-rm="${i}">Remover</button></div>
        <div class="r"><span class="price">${money(x.price * x.qty)}</span><span class="qty"><button type="button" data-dec="${i}" aria-label="Diminuir">−</button><span>${x.qty}</span><button type="button" data-inc="${i}" aria-label="Aumentar">+</button></span></div></div>`).join("")
        + (o.coupon ? `<div class="field" style="margin-top:16px"><label for="cp">Cupom de desconto</label><div class="row" style="flex-wrap:nowrap"><input id="cp" placeholder="Ex.: ${esc(o.coupon.code)}" style="flex:1" value="${coupon ? esc(coupon.code) : ""}"><button class="btn btn-outline btn-sm" type="button" data-cp>Aplicar</button></div><span class="muted" style="font-size:12.5px">Dica da demonstração: use ${esc(o.coupon.code)}</span></div>` : "");
      const fee = o.fee ? o.fee(subtotal()) : 0;
      foot.innerHTML = `<div class="summary"><div><span>Subtotal</span><b>${money(subtotal())}</b></div>
        ${discount() ? `<div><span>Desconto (${esc(coupon.code)})</span><b>− ${money(discount())}</b></div>` : ""}
        ${o.feeLabel ? `<div><span>${esc(o.feeLabel)}</span><b>${fee ? money(fee) : "Grátis"}</b></div>` : ""}
        <div class="total"><span>Total</span><b>${money(subtotal() - discount() + fee)}</b></div></div>
        <button class="btn btn-block ${o.mode === "whatsapp" ? "btn-wa" : ""}" type="button" data-go>${o.mode === "whatsapp" ? icon("chat") : ""}${esc(o.checkoutLabel || "Finalizar compra")}</button>`;
      $$("[data-inc]", body).forEach((b) => b.addEventListener("click", () => { items[b.dataset.inc].qty++; save(); }));
      $$("[data-dec]", body).forEach((b) => b.addEventListener("click", () => { const it = items[b.dataset.dec]; it.qty--; if (it.qty < 1) items.splice(b.dataset.dec, 1); save(); }));
      $$("[data-rm]", body).forEach((b) => b.addEventListener("click", () => { items.splice(b.dataset.rm, 1); save(); }));
      const cp = $("[data-cp]", body);
      if (cp) cp.addEventListener("click", () => {
        const v = $("#cp", body).value.trim().toUpperCase();
        if (v === o.coupon.code) { coupon = o.coupon; toast(`Cupom ${v} aplicado: ${o.coupon.pct}% de desconto`); } else { coupon = null; toast("Cupom inválido nesta demonstração"); }
        render();
      });
      $("[data-go]", foot).addEventListener("click", () => { close(); setTimeout(() => (o.mode === "whatsapp" ? whatsappCheckout() : checkout()), 250); });
    }
    function add(item, silent) {
      const k = item.id + "|" + (item.variant || "");
      const ex = items.find((x) => x.id + "|" + (x.variant || "") === k);
      if (ex) ex.qty += item.qty || 1; else items.push(Object.assign({ qty: 1 }, item));
      save();
      if (!silent) { toast(`${item.name} adicionado`); if (o.openOnAdd) open(); }
    }
    function clear() { items = []; coupon = null; save(); }
    function orderLines() { return items.map((x) => `${x.qty}x ${x.name}${x.variant ? ` (${x.variant})` : ""} — ${money(x.price * x.qty)}`).join("\n"); }

    function whatsappCheckout() {
      const m = modal(`<h3 class="h3" style="margin-bottom:14px">Finalizar pedido</h3><div data-w></div>`, { width: 520, label: "Finalizar pedido" });
      wizard($("[data-w]", m.body), {
        finishLabel: "Enviar pedido pelo WhatsApp",
        initial: () => ({ tipo: "Entrega", pag: "Pix" }),
        steps: [{
          title: "Entrega e pagamento", form: true,
          render: (s) => `<div class="label" style="margin-bottom:8px">Como prefere receber?</div>
            <div class="seg" data-seg="tipo" style="margin-bottom:16px"><button type="button" aria-pressed="${s.tipo === "Entrega"}">Entrega</button><button type="button" aria-pressed="${s.tipo === "Retirada"}">Retirada</button></div>
            <div class="fgrid">${field("nome", "Nome", { value: s.nome, auto: "name" })}${field("tel", "WhatsApp", { type: "tel", value: s.tel })}
            <div class="full" data-end ${s.tipo === "Retirada" ? "hidden" : ""}>${field("end", "Endereço de entrega", { value: s.end, ph: "Rua, número e bairro", optional: s.tipo === "Retirada" })}</div>
            ${field("pag", "Forma de pagamento", { type: "select", options: o.payments || ["Pix", "Cartão na entrega", "Dinheiro"], value: s.pag })}
            ${field("obs", "Observações", { optional: true, value: s.obs, ph: o.obsPh || "Ex.: sem cebola" })}</div>`,
          bind: (body, s) => {
            const seg = $("[data-seg]", body);
            pick(seg, "button", (b) => { s.tipo = b.textContent; const end = $("[data-end]", body); end.hidden = s.tipo === "Retirada"; $("input", end).required = s.tipo !== "Retirada"; });
            const endIn = $("[data-end] input", body); if (endIn) endIn.required = s.tipo !== "Retirada";
          }
        }],
        onFinish: (s) => {
          const fee = o.fee ? o.fee(subtotal()) : 0;
          const msg = `Olá, ${o.business}! Quero fazer um pedido:\n\n${orderLines()}\n\n${fee ? `Taxa de entrega: ${money(fee)}\n` : ""}*Total: ${money(subtotal() - discount() + fee)}*\n\nNome: ${s.nome}\n${s.tipo === "Entrega" ? `Entrega: ${s.end}` : "Vou retirar no local"}\nPagamento: ${s.pag}${s.obs ? `\nObs.: ${s.obs}` : ""}`;
          setTimeout(() => { m.close(); waSim({ business: o.business, message: msg, onClose: () => clear() }); }, 10);
          return "";
        }
      });
    }

    function checkout() {
      const order = "NW-" + String(hash(Date.now() + "") % 90000 + 10000);
      const m = modal(`<h3 class="h3" style="margin-bottom:14px">Finalizar compra</h3><div data-w></div>`, { width: 560, label: "Finalizar compra" });
      const ship = (s) => (s.frete === "Expressa" ? 29.9 : (subtotal() - discount() >= (o.freeFrom || 299) ? 0 : 18.9));
      wizard($("[data-w]", m.body), {
        finishLabel: "Confirmar pedido",
        initial: () => ({ pagamento: "Pix", frete: "Econômica" }),
        steps: [
          { title: "Identificação", form: true, render: (s) => `<div class="fgrid">${field("nome", "Nome completo", { value: s.nome, auto: "name", full: true })}${field("email", "E-mail", { type: "email", value: s.email, auto: "email" })}${field("tel", "Celular", { type: "tel", value: s.tel })}</div><div class="notice">${icon("info")}<span>Demonstração: nenhum dado é enviado ou armazenado.</span></div>` },
          {
            title: "Entrega", form: true,
            render: (s) => `<div class="fgrid">${field("cep", "CEP", { cep: true, value: s.cep, ph: "00000-000" })}${field("num", "Número", { value: s.num })}${field("rua", "Endereço", { value: s.rua, full: true, ph: "Rua e bairro" })}</div>
              <div class="label" style="margin:4px 0 8px">Frete</div><div class="opts">${opt('data-f="Econômica"', "Econômica", "5 a 8 dias úteis", subtotal() - discount() >= (o.freeFrom || 299) ? "Grátis" : money(18.9), s.frete === "Econômica")}${opt('data-f="Expressa"', "Expressa", "1 a 3 dias úteis", money(29.9), s.frete === "Expressa")}</div>`,
            bind: (body, s) => pick(body, ".opt", (b) => { s.frete = b.dataset.f; })
          },
          {
            title: "Pagamento",
            render: (s) => `<div class="opts">${["Pix", "Cartão de crédito", "Boleto"].map((p) => opt(`data-p="${p}"`, p, p === "Pix" ? "Aprovação imediata" : p === "Boleto" ? "Compensa em até 2 dias úteis" : "Em até 3x sem juros", "", s.pagamento === p)).join("")}</div>
              <div class="notice" style="margin-top:14px">${icon("shield")}<span><b>Nenhum pagamento é processado.</b> Esta é uma simulação: não solicitamos dados de cartão nem geramos cobranças.</span></div>`,
            bind: (body, s) => pick(body, ".opt", (b) => { s.pagamento = b.dataset.p; })
          },
          {
            title: "Revisão do pedido",
            render: (s) => `<div class="summary">${items.map((x) => `<div><span>${x.qty}x ${esc(x.name)}${x.variant ? ` · ${esc(x.variant)}` : ""}</span><b>${money(x.qty * x.price)}</b></div>`).join("")}
              ${discount() ? `<div><span>Desconto</span><b>− ${money(discount())}</b></div>` : ""}<div><span>Frete (${esc(s.frete)})</span><b>${ship(s) ? money(ship(s)) : "Grátis"}</b></div>
              <div class="total"><span>Total</span><b>${money(subtotal() - discount() + ship(s))}</b></div></div>
              <p class="muted" style="font-size:14px;margin-top:12px">Entrega para ${esc(s.rua)}, ${esc(s.num)} · CEP ${esc(s.cep)} · Pagamento: ${esc(s.pagamento)}</p>`
          }
        ],
        onFinish: (s) => {
          const html = `<div class="success"><span class="ok">${icon("check")}</span><h3 class="h3">Pedido ${order} recebido!</h3>
            <p class="muted">Obrigado, ${esc(s.nome.split(" ")[0])}. Em um site real, você receberia a confirmação por e-mail${s.pagamento === "Pix" ? " e o código Pix para pagamento" : ""}.</p>
            <div class="notice" style="text-align:left">${icon("info")}<span><b>Compra simulada.</b> Nenhum pedido foi registrado e nenhum valor foi cobrado.</span></div>
            <button class="btn btn-block" type="button" data-close>Voltar à loja</button></div>`;
          clear(); return html;
        }
      });
    }

    $$("[data-cart-open]").forEach((b) => b.addEventListener("click", open));
    render();
    return { add, open, close, clear, get items() { return items; }, count, subtotal, onChange: (f) => listeners.push(f) };
  }

  /* ---------- galeria ---------- */
  function lightbox(selector) {
    const btns = $$(selector); if (!btns.length) return;
    const lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Galeria");
    lb.innerHTML = `<button class="lb-x" type="button" aria-label="Fechar">${icon("x")}</button><button class="lb-p" type="button" aria-label="Anterior">${icon("left")}</button><figure style="margin:0"><img alt=""><p></p></figure><button class="lb-n" type="button" aria-label="Próxima">${icon("right")}</button>`;
    document.body.appendChild(lb);
    let i = 0; let list = btns;
    const layer = { dim: false, close: () => { lb.classList.remove("open"); popLayer(layer); layer.isOpen = false; } };
    function show() { const b = list[i]; $("img", lb).src = imgUrl(b.dataset.full, 1600); $("img", lb).alt = b.dataset.caption || ""; $("p", lb).textContent = b.dataset.caption || ""; }
    btns.forEach((b) => b.addEventListener("click", () => { list = btns.filter((x) => x.offsetParent !== null); i = list.indexOf(b); show(); lb.classList.add("open"); if (!layer.isOpen) { layer.isOpen = true; pushLayer(layer); } $(".lb-x", lb).focus(); }));
    $(".lb-x", lb).addEventListener("click", layer.close);
    $(".lb-p", lb).addEventListener("click", () => { i = (i - 1 + list.length) % list.length; show(); });
    $(".lb-n", lb).addEventListener("click", () => { i = (i + 1) % list.length; show(); });
    lb.addEventListener("click", (e) => { if (e.target === lb) layer.close(); });
    document.addEventListener("keydown", (e) => { if (!layer.isOpen) return; if (e.key === "ArrowLeft") $(".lb-p", lb).click(); if (e.key === "ArrowRight") $(".lb-n", lb).click(); });
  }

  /* ---------- filtros ---------- */
  function filter(group, items, attr = "cat", onChange) {
    const btns = $$("[data-filter]", group);
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      const f = b.dataset.filter;
      $$(items).forEach((el) => {
        const show = f === "all" || (el.dataset[attr] || "").split(" ").includes(f);
        el.hidden = !show; if (show) { el.classList.remove("fade-in"); void el.offsetWidth; el.classList.add("fade-in"); }
      });
      if (onChange) onChange(f);
    }));
  }

  /* ---------- roteador de páginas ---------- */
  function router(def) {
    const pages = $$("[data-page]"); if (!pages.length) return;
    const base = document.title;
    let first = true;
    function go() {
      const name = (location.hash.match(/^#\/([\w-]+)/) || [])[1] || def;
      const target = pages.find((p) => p.dataset.page === name) || pages.find((p) => p.dataset.page === def);
      pages.forEach((p) => p.classList.toggle("on", p === target));
      $$('a[href^="#/"]').forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#/" + target.dataset.page));
      if (!first) { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); document.documentElement.style.scrollBehavior = ""; }
      first = false;
      document.title = target.dataset.title ? `${target.dataset.title} | ${base}` : base;
    }
    addEventListener("hashchange", go); go();
  }


  /* ---------- cardápio digital ---------- */
  function menu(root, o) {
    const cartApi = o.cart;
    root.innerHTML = `<div class="menu-tabs"><div class="chips scroll" role="tablist" aria-label="Categorias do cardápio">${o.cats.map((c, i) => `<button class="chip" type="button" role="tab" data-mc="${c.id}" aria-selected="${i === 0}">${esc(c.name)}</button>`).join("")}</div></div>
      ${o.cats.map((c) => `<section class="menu-sec" id="m-${c.id}" aria-label="${esc(c.name)}"><h3 class="menu-h">${esc(c.name)}</h3><div class="menu-grid">${o.items.filter((x) => x.cat === c.id).map((x) => `
        <article class="mi"><button type="button" class="mi-btn" data-item="${x.id}" aria-label="Adicionar ${esc(x.name)}">
          <span class="mi-t"><b>${esc(x.name)}</b>${x.tag ? `<em class="tag soft">${esc(x.tag)}</em>` : ""}<span class="mi-d">${esc(x.desc || "")}</span><span class="price">${x.from ? "a partir de " : ""}${money(x.price)}</span></span>
          ${x.img ? photo(x.img, { w: 360, alt: x.name, cls: "mi-p", sizes: "140px" }) : ""}<span class="mi-plus" aria-hidden="true">${icon("plus")}</span></button></article>`).join("")}</div></section>`).join("")}`;
    const tabs = $$("[data-mc]", root);
    tabs.forEach((t) => t.addEventListener("click", () => { const sec = document.getElementById("m-" + t.dataset.mc); sec.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { const id = e.target.id.slice(2); tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.mc === id)); const on = tabs.find((t) => t.dataset.mc === id); if (on) on.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } }), { rootMargin: "-45% 0px -50% 0px" });
      $$(".menu-sec", root).forEach((s) => io.observe(s));
    }
    $$("[data-item]", root).forEach((b) => b.addEventListener("click", () => {
      const it = o.items.find((x) => x.id === b.dataset.item);
      if (!it.groups) { cartApi.add({ id: it.id, name: it.name, price: it.price, img: it.img }); return; }
      customize(it);
    }));
    function customize(it) {
      const st = {}; it.groups.forEach((g) => { st[g.id] = g.type === "one" && g.default != null ? [g.default] : []; });
      let qty = 1;
      const priceOf = () => {
        let p = it.price;
        it.groups.forEach((g) => {
          const sel = st[g.id].map((i) => g.options[i]);
          if (g.pricing === "max") p += sel.length ? Math.max(...sel.map((x) => x.price || 0)) : 0;
          else p += sel.reduce((a, x) => a + (x.price || 0), 0);
        });
        return p;
      };
      const m = modal(`${it.img ? photo(it.img, { w: 900, alt: it.name, cls: "cz-p" }) : ""}<h3 class="h3" style="margin:16px 0 4px">${esc(it.name)}</h3><p class="muted" style="font-size:14.5px">${esc(it.desc || "")}</p>
        ${it.groups.map((g) => `<div class="cz-g" data-g="${g.id}"><div class="label" style="margin:18px 0 8px;display:flex;justify-content:space-between">${esc(g.label)}<span class="muted" style="font-weight:400;font-size:13px">${g.type === "one" ? "Escolha 1" : `Até ${g.max || g.options.length}`}${g.required ? " · obrigatório" : ""}</span></div>
          <div class="opts">${g.options.map((op, i) => opt(`data-i="${i}"`, esc(op.name), esc(op.desc || ""), op.price ? (g.pricing === "max" ? "+" : "+ ") + money(op.price) : "", st[g.id].includes(i))).join("")}</div></div>`).join("")}
        ${field("obs", "Alguma observação?", { optional: true, ph: o.obsPh || "Ex.: sem cebola" })}
        <p class="err" data-e style="color:#d92d4b;font-size:14px" hidden></p>
        <div class="row" style="flex-wrap:nowrap;position:sticky;bottom:-28px;background:var(--bg);padding:14px 0 4px"><span class="qty"><button type="button" data-q="-1" aria-label="Diminuir">−</button><span data-qv>1</span><button type="button" data-q="1" aria-label="Aumentar">+</button></span><button class="btn" type="button" data-add style="flex:1">Adicionar · <span data-tot></span></button></div>`, { width: 560, label: it.name });
      const b = m.body; const upd = () => { $("[data-tot]", b).textContent = money(priceOf() * qty); };
      it.groups.forEach((g) => {
        const wrap = $(`[data-g="${g.id}"]`, b);
        $$(".opt", wrap).forEach((btn) => btn.addEventListener("click", () => {
          const i = +btn.dataset.i;
          if (g.type === "one") { st[g.id] = [i]; $$(".opt", wrap).forEach((x) => x.setAttribute("aria-pressed", x === btn)); }
          else {
            const on = st[g.id].includes(i);
            if (!on && st[g.id].length >= (g.max || 99)) { toast(`Escolha até ${g.max} opções`); return; }
            st[g.id] = on ? st[g.id].filter((x) => x !== i) : [...st[g.id], i]; btn.setAttribute("aria-pressed", !on);
          }
          upd();
        }));
      });
      $$("[data-q]", b).forEach((x) => x.addEventListener("click", () => { qty = Math.max(1, qty + +x.dataset.q); $("[data-qv]", b).textContent = qty; upd(); }));
      $("[data-add]", b).addEventListener("click", () => {
        const miss = it.groups.find((g) => g.required && !st[g.id].length);
        if (miss) { const e = $("[data-e]", b); e.textContent = `Escolha: ${miss.label.toLowerCase()}.`; e.hidden = false; return; }
        const parts = it.groups.map((g) => st[g.id].map((i) => g.options[i].name).join(g.joiner || " + ")).filter(Boolean);
        const obs = $("textarea[name=obs],input[name=obs]", b).value.trim();
        if (obs) parts.push("Obs.: " + obs);
        cartApi.add({ id: it.id, name: it.name, price: priceOf(), img: it.img, qty, variant: parts.join(" · ") });
        m.close();
      });
      upd();
    }
  }

  function cartFab(c, label) {
    const b = document.createElement("button"); b.type = "button"; b.className = "cart-fab";
    document.body.appendChild(b);
    const upd = () => { const n = c.count(); b.innerHTML = `${icon("bag")}${esc(label || "Ver pedido")} <span>${n} ${n === 1 ? "item" : "itens"} · ${money(c.subtotal())}</span>`; b.classList.toggle("show", n > 0); };
    b.addEventListener("click", c.open); c.onChange(upd); upd();
  }

  /* ---------- fotos declaradas no HTML ---------- */
  function hydrate(root = document) {
    $$("[data-img]", root).forEach((el) => {
      if (el.dataset.done) return; el.dataset.done = "1";
      el.classList.add("photo");
      el.insertAdjacentHTML("beforeend", img(el.dataset.img, { w: +el.dataset.w || 900, alt: el.dataset.alt || "", sizes: el.dataset.sizes || "100vw", eager: el.hasAttribute("data-eager") }));
    });
  }

  /* ---------- NUVORA: faixa, chamada comercial, menus ---------- */
  function boot(o) {
    const model = o.model;
    const wa = (msg) => `https://wa.me/${String(NV.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
    const portfolio = "../index.html#portfolio";
    const ribbon = document.createElement("div");
    ribbon.className = "nv-ribbon";
    ribbon.innerHTML = `<span class="tag">Demonstração</span><span class="hide-s">Site fictício criado pela</span><b>NUVORA WEB</b><a href="${portfolio}" target="_top">Ver portfólio</a>`;
    document.body.prepend(ribbon);
    const cta = document.createElement("section");
    cta.className = "nv-cta"; cta.setAttribute("aria-label", "Chamada da NUVORA WEB");
    cta.innerHTML = `<div class="wrap"><div><span class="nv-k"><img src="../assets/favicon.svg" alt="" width="22" height="22">Modelo demonstrativo da NUVORA WEB</span>
      <h2>Gostou deste modelo? Tenha um site profissional personalizado para sua empresa a partir de R$ 500,00.</h2>
      <p>Marca, textos, preços e dados desta página são fictícios e servem apenas para demonstração.</p></div>
      <div class="nv-actions"><a class="nv-btn nv-primary" href="${wa(`Olá, NUVORA WEB! Vi o modelo ${model} (${o.category}) no portfólio e quero um site como este.`)}" target="_blank" rel="noopener">Quero um site como este</a>
      <a class="nv-btn nv-ghost" href="${portfolio}" target="_top">Ver outros modelos</a></div></div>`;
    document.body.appendChild(cta);
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    const burger = $(".burger"), links = $(".nav-links");
    if (burger && links) {
      burger.addEventListener("click", () => { const open = !links.classList.contains("open"); links.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); });
      $$("a", links).forEach((a) => a.addEventListener("click", () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
    }
    const framed = window.parent !== window;
    if (framed) $$('a[target="_top"]').forEach((a) => a.addEventListener("click", (e) => { try { if (window.parent.location.origin === location.origin) { e.preventDefault(); window.parent.postMessage("nuvora:close", location.origin); } } catch (err) { /* abre normalmente */ } }));
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href="#"]');
      if (a) { e.preventDefault(); toast("Link ilustrativo nesta demonstração"); }
    });
    hydrate();
    if (o.router) router(o.router);
    lightbox("[data-full]");
    $$("[data-filter-group]").forEach((g) => filter(g, g.dataset.filterGroup));
  }

  window.Kit = { $, $$, icon, esc, money, img, imgUrl, photo, toast, modal, waSim, wizard, booking, cart, dateTimeStep, opt, pick, field, validate, formData, bindMasks, lightbox, filter, router, boot, hydrate, menu, cartFab, fmtDay, nextDays, store };
})();
