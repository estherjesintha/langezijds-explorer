/* Langezijds Explorer: page interactions (language, theme, map pan/zoom, stops, finder, info). */
(function () {
  "use strict";
  const C = window.LZ_CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  const state = {
    lang: params.get("lang") || store.get("lz-lang") || ((navigator.language || "").toLowerCase().startsWith("nl") ? "nl" : "en"),
    theme: params.get("theme") || store.get("lz-theme") || "day",
    floor: +(params.get("floor") || 1),
    selected: null
  };
  if (!C.ui[state.lang]) state.lang = "en";
  const T = () => C.ui[state.lang];
  const tx = (o) => (o && (o[state.lang] || o.en)) || "";
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
  const floorName = (f) => `${T()["floor" + f]} (${T()["floor" + f + "sub"].toLowerCase()})`;

  // ---------------- map ----------------
  const svg = $("#map"), stage = $("#stage");
  const isPortrait = () => stage.clientWidth / Math.max(stage.clientHeight, 1) < 0.95;
  const map = LZMap.createMap(svg, {
    portrait: isPortrait(), floor: state.floor, lang: state.lang,
    onPin: (id) => openStop(id),
    onStairs: (f) => setFloor(f)
  });

  // ---- view box pan / zoom ----
  let base = map.base(), vb = Object.assign({}, base), anim = null;
  const MAXZ = 7;
  function clampVB(v) {
    const w = Math.min(base.w, Math.max(base.w / MAXZ, v.w));
    const h = w * base.h / base.w;
    const cx = Math.min(base.x + base.w, Math.max(base.x, v.x + v.w / 2));
    const cy = Math.min(base.y + base.h, Math.max(base.y, v.y + v.h / 2));
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }
  function applyVB(v) {
    vb = clampVB(v);
    svg.setAttribute("viewBox", `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    const z = base.w / vb.w;
    map.setPinScale(Math.pow(1 / z, 0.62) * (map.portrait ? 1.05 : 1));
    stage.classList.toggle("is-zoomed", z > 1.05);
  }
  function animateVB(target, ms = 650) {
    cancelAnimationFrame(anim);
    const from = Object.assign({}, vb), to = clampVB(target), t0 = performance.now();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return applyVB(to);
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms), e = ease(k);
      applyVB({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e });
      if (k < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  function zoomAt(factor, px, py) {
    const pt = toSvg(px, py);
    const w = vb.w / factor, h = vb.h / factor;
    applyVB({ x: pt.x - (pt.x - vb.x) / factor, y: pt.y - (pt.y - vb.y) / factor, w, h });
  }
  function toSvg(px, py) {
    const p = svg.createSVGPoint(); p.x = px; p.y = py;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }
  function unitsPerPx() { const r = svg.getBoundingClientRect(); return Math.max(vb.w / r.width, vb.h / r.height); }
  function focusOn(X, Y, zoom = 2.4) {
    const w = base.w / zoom, h = base.h / zoom;
    // keep the pin clear of the sheet: shift view so the pin sits left (desktop) or high (mobile)
    const sheetOpen = !$("#sheet").hidden, wide = innerWidth > 900;
    let ox = 0, oy = 0;
    if (sheetOpen && wide) ox = w * 0.18;
    if (sheetOpen && !wide) oy = h * 0.2;
    animateVB({ x: X - w / 2 + ox, y: Y - h / 2 + oy, w, h });
  }

  // pointers: drag to pan, pinch / wheel to zoom
  const ptrs = new Map(); let dragged = false, pinch0 = null;
  svg.addEventListener("pointerdown", (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) dragged = false;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), vb: Object.assign({}, vb) }; }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    const prev = ptrs.get(e.pointerId), cur = { x: e.clientX, y: e.clientY };
    ptrs.set(e.pointerId, cur);
    if (ptrs.size === 1) {
      const dx = cur.x - prev.x, dy = cur.y - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) {
        if (!dragged && Math.hypot(dx, dy) < 2) return;
        dragged = true; svg.setPointerCapture(e.pointerId); cancelAnimationFrame(anim);
        const k = unitsPerPx();
        applyVB({ x: vb.x - dx * k, y: vb.y - dy * k, w: vb.w, h: vb.h });
      }
    } else if (ptrs.size === 2 && pinch0) {
      dragged = true;
      const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      const f = d / pinch0.d, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      vb = pinch0.vb; const pt = toSvg(mx, my);
      applyVB({ x: pt.x - (pt.x - pinch0.vb.x) / f, y: pt.y - (pt.y - pinch0.vb.y) / f, w: pinch0.vb.w / f, h: pinch0.vb.h / f });
    }
  });
  const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; };
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
  svg.addEventListener("click", (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);
  svg.addEventListener("wheel", (e) => { e.preventDefault(); cancelAnimationFrame(anim); zoomAt(Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY); }, { passive: false });
  svg.addEventListener("dblclick", (e) => zoomAt(1.8, e.clientX, e.clientY));
  $("#zoomIn").onclick = () => { const r = svg.getBoundingClientRect(); const c = { x: vb.x + vb.w / 2, y: vb.y + vb.h / 2 }; animateVB({ x: c.x - vb.w / 3.2, y: c.y - vb.h / 3.2, w: vb.w / 1.6, h: vb.h / 1.6 }, 300); };
  $("#zoomOut").onclick = () => { const c = { x: vb.x + vb.w / 2, y: vb.y + vb.h / 2 }; animateVB({ x: c.x - vb.w * 0.8, y: c.y - vb.h * 0.8, w: vb.w * 1.6, h: vb.h * 1.6 }, 300); };
  $("#zoomFit").onclick = () => animateVB(base, 500);

  let rz;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      const p = isPortrait();
      if (p !== map.portrait) { map.setPortrait(p); base = map.base(); applyVB(base); map.setFloor(state.floor); if (state.selected) map.select(state.selected); }
    }, 150);
  });

  // ---------------- floors ----------------
  function setFloor(f, keepView) {
    state.floor = f;
    map.setFloor(f);
    if (state.selected) map.select(state.selected);
    $$(".floor-tab").forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.floor === f)));
    $("#floorBadge").textContent = floorName(f);
    $("#floorBadge").classList.remove("pop"); void $("#floorBadge").offsetWidth; $("#floorBadge").classList.add("pop");
    applyVB(vb);
  }
  $$(".floor-tab").forEach((b) => (b.onclick = () => setFloor(+b.dataset.floor)));

  // ---------------- stops ----------------
  function renderStopList() {
    $("#stopList").innerHTML = C.stops.map((s) => `
      <li><button type="button" data-id="${s.id}" style="--pin:${s.color}" aria-pressed="${state.selected === s.id}">
        <span class="sl-num">${s.n}</span><span class="sl-emoji">${s.emoji}</span>
        <span class="sl-title">${tx(s.title)}<small>${T()["floor" + s.floor]}</small></span>
      </button></li>`).join("");
    $$("#stopList button").forEach((b) => (b.onclick = () => openStop(b.dataset.id)));
  }

  function videoBlock(s) {
    if (s.video) {
      return `<button type="button" class="video has-video" data-yt="${s.video}" aria-label="${T().watch}">
        <img src="https://i.ytimg.com/vi/${s.video}/hqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span></button>`;
    }
    return `<div class="video soon"><svg class="soon-orbi" aria-hidden="true"><use href="#orbi"/></svg>
      <div><b>🎬 ${T().videoSoon}</b><span>${T().videoSoonText}</span></div></div>`;
  }

  function openStop(id, fromTour) {
    const s = C.stops.find((x) => x.id === id); if (!s) return;
    state.selected = id;
    if (map.floor !== s.floor) setFloor(s.floor);
    map.select(id);
    const i = C.stops.indexOf(s), n = C.stops.length;
    const sheet = $("#sheet");
    sheet.style.setProperty("--pin", s.color);
    sheet.innerHTML = `
      <div class="sheet-grip" aria-hidden="true"></div>
      <button type="button" class="sheet-close" aria-label="${T().close}">✕</button>
      <div class="sheet-head">
        <span class="sheet-num">${s.n}</span>
        <div><small>${T().stop} ${s.n} ${T().of} ${n} · ${floorName(s.floor)}</small><h3>${s.emoji} ${tx(s.title)}</h3></div>
      </div>
      ${videoBlock(s)}
      <p class="sheet-text">${tx(s.text)}</p>
      ${s.tips && s.tips.length ? `<div class="tips"><b>💡 ${T().goodToKnow}</b><ul>${s.tips.map((t) => `<li>${tx(t)}</li>`).join("")}</ul></div>` : ""}
      ${s.photo ? `<figure class="photo"><img src="${s.photo.src}" alt="" loading="lazy"><figcaption>${tx(s.photo)}</figcaption></figure>` : ""}
      <div class="sheet-nav">
        <button type="button" class="ghost" data-go="${i - 1}" ${i === 0 ? "disabled" : ""}>← ${T().prev}</button>
        ${i < n - 1 ? `<button type="button" class="primary" data-go="${i + 1}">${T().next} →</button>` : `<span class="done">🎉 ${T().tourDone}</span>`}
      </div>`;
    sheet.hidden = false;
    stage.classList.add("has-sheet"); document.body.classList.add("sheet-open");
    requestAnimationFrame(() => sheet.classList.add("open"));
    if (innerWidth <= 900) {
      const r = stage.getBoundingClientRect();
      if (r.top < 40 || r.top > innerHeight * 0.3) stage.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    sheet.scrollTop = 0;
    $(".sheet-close", sheet).onclick = closeStop;
    $$("[data-go]", sheet).forEach((b) => (b.onclick = () => openStop(C.stops[+b.dataset.go].id, true)));
    const v = $(".has-video", sheet);
    if (v) v.onclick = () => {
      v.outerHTML = `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&playsinline=1" title="${tx(s.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    };
    $$("#stopList button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
    const p = map.stopPos(id);
    focusOn(p[0], p[1], innerWidth > 900 ? 2.3 : 2.0);
    history.replaceState(null, "", updateUrl({ stop: id }));
  }
  function closeStop() {
    const sheet = $("#sheet");
    sheet.classList.remove("open");
    stage.classList.remove("has-sheet"); document.body.classList.remove("sheet-open");
    setTimeout(() => (sheet.hidden = true), 250);
    state.selected = null; map.select(null);
    $$("#stopList button").forEach((b) => b.setAttribute("aria-pressed", "false"));
    history.replaceState(null, "", updateUrl({ stop: null }));
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#sheet").hidden) closeStop();
    if (!$("#sheet").hidden && state.selected && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !/INPUT/.test(document.activeElement.tagName)) {
      const i = C.stops.findIndex((s) => s.id === state.selected) + (e.key === "ArrowRight" ? 1 : -1);
      if (C.stops[i]) openStop(C.stops[i].id, true);
    }
  });
  $("#tourBtn").onclick = () => openStop(C.stops[0].id, true);

  function updateUrl(o) {
    const u = new URL(location.href);
    for (const k in o) { if (o[k] === null) u.searchParams.delete(k); else u.searchParams.set(k, o[k]); }
    return u.pathname + (u.search ? u.search : "") + u.hash;
  }

  // ---------------- layers / legend ----------------
  $("#layerFac").onchange = (e) => map.setLayer("facilities", e.target.checked);
  $("#layerExit").onchange = (e) => map.setLayer("exits", e.target.checked);
  $("#legendBtn").onclick = () => {
    const L = $("#legend"), open = L.hidden;
    L.hidden = !open; $("#legendBtn").setAttribute("aria-expanded", String(open));
  };
  function renderLegend() {
    $("#legend").innerHTML = `<b>${T().legendTitle}</b><ul>${C.legend.map((l) => `<li><i class="sw ${l.cls}"></i>${tx(l)}</li>`).join("")}
      <li><i class="sw-icon wc">WC</i>${state.lang === "nl" ? "Toiletten" : "Toilets"}</li>
      <li><i class="sw-icon lift">⇅</i>${state.lang === "nl" ? "Lift" : "Lift"}</li>
      <li><i class="sw-icon exit">⇱</i>${state.lang === "nl" ? "Nooduitgang / vluchttrap" : "Emergency exit / escape stairs"}</li>
      <li><i class="sw-route"></i>${state.lang === "nl" ? "Route van de rondleiding" : "Tour route"}</li></ul>`;
  }

  // ---------------- room finder ----------------
  $("#finder").onsubmit = (e) => {
    e.preventDefault();
    const raw = $("#finderInput").value.trim();
    const m = raw.toUpperCase().replace(/^LA[\s-]*/, "").match(/^([12])([1-5])(\d{2})[A-Z]?$/);
    const msg = $("#finderMsg");
    if (!m) { map.highlight(null); msg.innerHTML = `${T().roomInvalid}<br><small>${T().roomHelp}</small>`; msg.className = "finder-msg show warn"; return; }
    const room = m[1] + m[2] + m[3], f = +m[1], wing = +m[2];
    const known = C.knownRooms[room];
    closeStop();
    setFloor(f);
    if (known) {
      map.highlight({ floor: f, wing, x: known.x, y: known.y, room });
      msg.innerHTML = fmt(T().roomExact, { room: "LA " + room, name: tx(known), floor: floorName(f) });
      const p = map.project(known.x, known.y); focusOn(p[0], p[1], 2.2);
    } else {
      map.highlight({ floor: f, wing });
      msg.innerHTML = fmt(T().roomFound, { room: "LA " + room, floor: floorName(f), wing: `${f}${wing}xx` });
      const w = C.wings.find((x) => x.d === wing), p = map.project((w.x0 + w.x1) / 2, 560);
      focusOn(p[0], p[1], 1.6);
    }
    msg.className = "finder-msg show";
  };

  // ---------------- info sections ----------------
  function renderInfo() {
    $("#visitCards").innerHTML = C.visit.map((v) => `
      <article class="card"><div class="card-icon">${v.icon}</div><h3>${tx(v.title)}</h3><p>${tx(v.body)}</p>
      <div class="card-links">${v.maps ? `<a href="${v.maps}" target="_blank" rel="noopener">🗺️ ${T().openMaps}</a>` : ""}
      <a class="src" href="${v.src}" target="_blank" rel="noopener">utwente.nl ↗</a></div></article>`).join("");
    $("#rulesList").innerHTML = C.rules.map((r) => `<li><span>${r.icon}</span><p>${tx(r)}</p></li>`).join("") +
      `<li class="rules-src"><a href="${C.rulesSrc}" target="_blank" rel="noopener">utwente.nl ↗</a></li>`;
    const E = C.emergency;
    $("#emNumbers").innerHTML = `<p>${T().emergencyIntro}</p>` + E.numbers.map((n) => `
      <a class="em-num${n.main ? " main" : ""}" href="tel:${n.tel}"><small>${tx(n.label)}</small><b>${n.num}</b></a>`).join("");
    $("#emSteps").innerHTML = E.steps.map((s) => `<li><span>${s.icon}</span><p>${tx(s)}</p></li>`).join("");
    $("#emNote").innerHTML = `${tx(E.note)} <a href="${E.src}" target="_blank" rel="noopener">utwente.nl ↗</a>`;
    $("#aboutText").innerHTML = tx(C.about);
    $("#verifiedDate").textContent = state.lang === "nl" ? "december 2026" : C.verified;
    $("#sources").innerHTML = C.sources.map((s) => `<li>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${tx(s)}</a>` : tx(s)}</li>`).join("");
  }

  // ---------------- language / theme ----------------
  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((n) => (n.textContent = T()[n.dataset.i18n] ?? n.textContent));
    $$("[data-i18n-html]").forEach((n) => (n.innerHTML = T()[n.dataset.i18nHtml]));
    $$("[data-i18n-ph]").forEach((n) => (n.placeholder = T()[n.dataset.i18nPh]));
    $$("[data-i18n-aria]").forEach((n) => n.setAttribute("aria-label", T()[n.dataset.i18nAria]));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    map.setLang(state.lang);
    applyVB(vb);
    renderStopList(); renderLegend(); renderInfo();
    $("#floorBadge").textContent = floorName(state.floor);
    $("#finderMsg").className = "finder-msg"; map.highlight(null);
    if (state.selected) openStop(state.selected);
  }
  $$("[data-lang]").forEach((b) => (b.onclick = () => { state.lang = b.dataset.lang; store.set("lz-lang", state.lang); applyLang(); }));

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    $('meta[name="theme-color"]').content = state.theme === "night" ? "#0b1030" : "#2b59ff";
  }
  $("#themeBtn").onclick = () => { state.theme = state.theme === "night" ? "day" : "night"; store.set("lz-theme", state.theme); applyTheme(); };

  $("#sosBtn").onclick = (e) => { e.preventDefault(); $("#emergency").scrollIntoView({ behavior: "smooth" }); };

  // ---------------- init ----------------
  applyTheme();
  applyLang();
  setFloor(state.floor);
  applyVB(base);
  const sp = params.get("stop"), found = sp && C.stops.find((s) => s.id === sp || String(s.n) === sp);
  const startStop = found && found.id;
  if (startStop) setTimeout(() => openStop(startStop), 300);
})();
