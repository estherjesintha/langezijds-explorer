/* Langezijds Explorer: illustrated SVG map renderer.
 * Draws the building from js/geometry.js, the surroundings, the tour route and the pins.
 * Used by the website (interactive) and by the leaflet (static).
 */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  // World bounds in floor-plan coordinates (building spans ~0..4520 x 0..1166).
  const W = { x0: -430, y0: -700, x1: 4960, y1: 1820 };
  const NORTH_DEG = -30; // north arrow on UT's plans points ~30° anticlockwise from "up"

  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // Catmull-Rom spline through points -> SVG path
  function smooth(pts, tension = 0.5) {
    if (pts.length < 2) return "";
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) * tension / 3, p1[1] + (p2[1] - p0[1]) * tension / 3];
      const c2 = [p2[0] - (p3[0] - p1[0]) * tension / 3, p2[1] - (p3[1] - p1[1]) * tension / 3];
      d += `C${c1[0].toFixed(0)},${c1[1].toFixed(0)} ${c2[0].toFixed(0)},${c2[1].toFixed(0)} ${p2[0]},${p2[1]}`;
    }
    return d;
  }
  // Rounded-corner polyline (for corridor routes: straight segments, soft corners)
  function rounded(pts, r = 70) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
      const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const p = [bx - (bx - ax) / l1 * rr, by - (by - ay) / l1 * rr];
      const q = [bx + (cx - bx) / l2 * rr, by + (cy - by) / l2 * rr];
      d += `L${p[0].toFixed(0)},${p[1].toFixed(0)}Q${bx},${by} ${q[0].toFixed(0)},${q[1].toFixed(0)}`;
    }
    const last = pts[pts.length - 1];
    return d + `L${last[0]},${last[1]}`;
  }

  function createMap(svg, opts) {
    const G = window.LZ_GEOMETRY, C = window.LZ_CONTENT;
    const st = Object.assign({ portrait: false, floor: 1, lang: "en", layers: { facilities: true, exits: false },
      selected: null, highlight: null, interactive: true, showAllFloors: false, onPin: null, onStairs: null }, opts || {});
    let world, marks, pinScale = 1;

    const P = (x, y) => st.portrait ? [y - W.y0, W.x1 - x] : [x, y];
    const t = (o) => (o && (o[st.lang] || o.en)) || "";

    function base() {
      return st.portrait ? { x: 0, y: 0, w: W.y1 - W.y0, h: W.x1 - W.x0 } : { x: W.x0, y: W.y0, w: W.x1 - W.x0, h: W.y1 - W.y0 };
    }

    function defs() {
      const d = el("defs", null, svg);
      d.innerHTML = `
        <filter id="lzShadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="var(--shadow)" flood-opacity="0.35"/></filter>
        <filter id="lzPinShadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.28"/></filter>
        <filter id="lzGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="lzSoftGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
        <radialGradient id="lzGrass" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="var(--grass1)"/><stop offset="1" stop-color="var(--grass2)"/></radialGradient>
        <radialGradient id="lzLamp" r="50%"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
        <pattern id="lzTiles" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="var(--plaza)"/><path d="M0 0H60V60" fill="none" stroke="var(--plaza-line)" stroke-width="4"/></pattern>
        <pattern id="lzStairs" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="var(--stairs)"/><rect width="22" height="7" fill="var(--stairs-line)"/></pattern>
        <path id="lzArc" d="M-118,0 A118,118 0 0 1 118,0"/>
        <symbol id="lzTree" viewBox="-50 -50 100 100"><circle r="46" fill="var(--tree1)"/><circle cx="-12" cy="-12" r="26" fill="var(--tree2)"/><circle cx="14" cy="10" r="10" fill="var(--tree3)" opacity=".7"/></symbol>`;
    }

    function landscape(g) {
      const r = rng(7);
      el("rect", { x: W.x0 - 400, y: W.y0 - 400, width: W.x1 - W.x0 + 800, height: W.y1 - W.y0 + 800, fill: "url(#lzGrass)", class: "lz-ground" }, g);
      // night sky sparkle (only visible at night)
      const sp = el("g", { class: "lz-night-only lz-sparkles" }, g);
      for (let i = 0; i < 90; i++) {
        el("circle", { cx: W.x0 + r() * (W.x1 - W.x0), cy: W.y0 + r() * (W.y1 - W.y0), r: 3 + r() * 6, fill: "#fff", opacity: (0.2 + r() * 0.5).toFixed(2), style: `animation-delay:${(r() * 4).toFixed(1)}s` }, sp);
      }
      // Hengelosestraat (behind the building)
      const road = el("g", { class: "lz-road" }, g);
      el("rect", { x: W.x0 - 200, y: -620, width: W.x1 - W.x0 + 400, height: 150, rx: 0, fill: "var(--road)" }, road);
      el("path", { d: `M${W.x0 - 200},-545H${W.x1 + 200}`, stroke: "var(--road-line)", "stroke-width": 10, "stroke-dasharray": "70 60", fill: "none" }, road);
      // car park behind (no entrance)
      const pk = el("g", { class: "lz-parking" }, g);
      el("rect", { x: 1450, y: -400, width: 2350, height: 250, rx: 40, fill: "var(--asphalt)" }, pk);
      for (let x = 1520; x < 3780; x += 110) el("path", { d: `M${x},-390V-300M${x},-250V-160`, stroke: "var(--road-line)", "stroke-width": 8 }, pk);
      el("path", { d: "M2625,-150V-60", stroke: "var(--asphalt)", "stroke-width": 90 }, pk);
      // O&O square (plaza) on the campus side
      const pl = el("g", { class: "lz-plaza" }, g);
      el("path", { d: "M1820,940 H3900 Q4000,940 4000,1040 V1380 Q4000,1480 3900,1480 H3100 Q3000,1480 2980,1560 L2950,1840 H2660 L2630,1560 Q2610,1480 2510,1480 H1820 Q1760,1480 1760,1420 V1000 Q1760,940 1820,940Z", fill: "url(#lzTiles)", stroke: "var(--plaza-edge)", "stroke-width": 10 }, pl);
      // pond / fountain (seen in the 2005 photo next to the main entrance)
      el("ellipse", { cx: 3420, cy: 1170, rx: 240, ry: 120, fill: "var(--water)", stroke: "var(--plaza-edge)", "stroke-width": 14 }, pl);
      el("ellipse", { cx: 3390, cy: 1150, rx: 120, ry: 40, fill: "#fff", opacity: 0.35 }, pl);
      // bike racks
      const bikes = el("g", { class: "lz-bikes" }, pl);
      for (let i = 0; i < 9; i++) el("rect", { x: 1900 + i * 52, y: 1030, width: 16, height: 120, rx: 8, fill: "var(--bike)" }, bikes);
      el("text", { x: 2110, y: 1215, class: "lz-ground-label", "text-anchor": "middle" }, bikes, "🚲");
      // lamps (glow at night)
      [[2100, 1400], [2550, 1010], [3100, 1010], [3800, 1400], [3800, 1010]].forEach(([x, y]) => {
        el("circle", { cx: x, cy: y, r: 130, fill: "url(#lzLamp)", class: "lz-night-only lz-lamp" }, pl);
        el("circle", { cx: x, cy: y, r: 16, fill: "var(--lamp)" }, pl);
      });
      // trees around the building (avoid building, plaza, road, car park)
      const trees = el("g", { class: "lz-trees" }, g);
      const avoid = [[-60, -40, 4580, 1200], [1740, 920, 4020, 1500], [2620, 1480, 2990, 1840], [1430, -420, 3820, -130], [W.x0 - 300, -640, W.x1 + 300, -460], [-60, 1100, 1760, 1220]];
      const ok = (x, y, m) => !avoid.some(([a, b, c, d]) => x > a - m && x < c + m && y > b - m && y < d + m);
      let placed = 0, tries = 0;
      while (placed < 120 && tries < 4000) {
        tries++;
        const x = W.x0 + 40 + r() * (W.x1 - W.x0 - 80), y = W.y0 + 40 + r() * (W.y1 - W.y0 - 80);
        const s = 70 + r() * 70;
        if (!ok(x, y, s * 0.7)) continue;
        el("use", { href: "#lzTree", x: x - s, y: y - s, width: s * 2, height: s * 2 }, trees); placed++;
      }
      // hedges along the plaza
      for (let x = 1840; x < 3980; x += 150) if (x < 2560 || x > 3060) el("use", { href: "#lzTree", x: x - 45, y: 1470 - 45, width: 90, height: 90 }, trees);
    }

    function roomClass(f, rm) {
      const [cat, x, y, w, h] = rm;
      if (f === 1 && cat === "other" && x >= 2380 && x + w <= 3260 && y + h <= 600) return "hall";
      if (f === 2 && cat === "other" && x >= 2350 && x + w <= 3210 && y + h <= 670) return "void";
      return cat;
    }

    function building(g, f) {
      const F = G[f];
      const b = el("g", { class: `lz-floor lz-floor-${f}`, "data-floor": f }, g);
      el("path", { d: F.footprint, transform: "translate(0,46)", class: "lz-wall" }, b);
      el("path", { d: F.footprint, class: "lz-slab", filter: "url(#lzShadow)" }, b);
      const rooms = el("g", { class: "lz-rooms" }, b);
      F.rooms.forEach((rm) => {
        const [, x, y, w, h] = rm, cls = roomClass(f, rm), i = 5;
        if (w < 2 * i + 4 || h < 2 * i + 4) return;
        el("rect", { x: x + i, y: y + i, width: w - 2 * i, height: h - 2 * i, rx: 10, class: `lz-room ${cls}` }, rooms);
      });
      // main staircase in the hall (floor 1) / void edge (floor 2)
      if (f === 1) {
        el("rect", { x: 2590, y: 360, width: 140, height: 90, rx: 8, fill: "url(#lzStairs)", class: "lz-stair" }, b);
        el("rect", { x: 2880, y: 360, width: 140, height: 90, rx: 8, fill: "url(#lzStairs)", class: "lz-stair" }, b);
      }
      // courtyards
      F.courts.forEach(([x, y, w, h], i) => {
        const c = el("g", { class: "lz-court" }, b);
        el("rect", { x: x + 4, y: y + 4, width: w - 8, height: h - 8, rx: 36, class: "lz-court-bg" }, c);
        el("ellipse", { cx: x + w / 2, cy: y + h / 2, rx: w * 0.36, ry: h * 0.3, class: "lz-court-lawn" }, c);
        el("path", { d: `M${x + 30},${y + h / 2} Q${x + w / 2},${y + h * 0.2} ${x + w - 30},${y + h / 2}`, class: "lz-court-path" }, c);
        const sx = i === 1 ? x + w - 80 : x + 80, sy = y + 90;
        el("circle", { cx: sx, cy: sy, r: 44, class: "lz-spiral" }, c);
        el("path", { d: `M${sx},${sy} m-30,0 a30,30 0 1 1 30,30 a18,18 0 1 1 -18,-18`, class: "lz-spiral-line" }, c);
        const ff = el("g", { class: "lz-night-only lz-fireflies" }, c);
        const r = rng(31 + i + f * 7);
        for (let k = 0; k < 9; k++) el("circle", { cx: x + 40 + r() * (w - 80), cy: y + 40 + r() * (h - 80), r: 7, style: `animation-delay:${(r() * 3).toFixed(1)}s` }, ff);
      });
      F.trees.forEach(([x, y]) => el("use", { href: "#lzTree", x: x - 62, y: y - 62, width: 124, height: 124, class: "lz-court-tree" }, b));
      // room-number area highlight (clipped to the footprint)
      const cp = el("clipPath", { id: `lzClip${f}` }, b);
      el("path", { d: F.footprint }, cp);
      el("g", { class: "lz-highlight", "clip-path": `url(#lzClip${f})` }, b);
      // tour route
      const route = C.routes[f];
      if (route) {
        const d = rounded(route, 90);
        el("path", { d, class: "lz-route-glow" }, b);
        el("path", { d, class: "lz-route-casing" }, b);
        el("path", { d, class: "lz-route" }, b);
      }
      if (f === 1) {
        const d = rounded(C.escape, 60);
        el("path", { d, class: "lz-escape lz-layer-exits-route" }, b);
      }
      return b;
    }

    // ---------- upright marks (labels, pins, icons) ----------
    function pinScaleNow() { return pinScale; }

    function placed(parent, x, y, cls, extra) {
      const [X, Y] = P(x, y);
      const g = el("g", Object.assign({ class: cls, transform: `translate(${X},${Y}) scale(${pinScale})`, "data-x": X, "data-y": Y }, extra || {}), parent);
      return g;
    }

    function label(parent, x, y, text, cls) {
      const g = placed(parent, x, y, `lz-label ${cls || ""}`);
      const tx = el("text", { "text-anchor": "middle", "dominant-baseline": "central" }, g, text);
      // pill background sized after layout
      requestAnimationFrame(() => {
        try {
          const bb = tx.getBBox();
          const rect = el("rect", { x: bb.x - 26, y: bb.y - 12, width: bb.width + 52, height: bb.height + 24, rx: (bb.height + 24) / 2, class: "lz-label-bg" });
          g.insertBefore(rect, tx);
        } catch (e) { /* not rendered yet */ }
      });
      return g;
    }

    function pin(parent, s) {
      const g = placed(parent, s.x, s.y, `lz-pin${st.selected === s.id ? " is-selected" : ""}`, {
        tabindex: st.interactive ? 0 : null, role: st.interactive ? "button" : null,
        "aria-label": `${s.n}. ${t(s.title)}`, "data-id": s.id, style: `--pin:${s.color}`
      });
      const inner = el("g", { class: "lz-pin-inner" }, g);
      el("circle", { r: 165, class: "lz-pin-pulse" }, inner);
      el("circle", { r: 132, class: "lz-pin-halo" }, inner);
      el("circle", { r: 104, class: "lz-pin-face", filter: "url(#lzPinShadow)" }, inner);
      el("circle", { r: 104, class: "lz-pin-ring" }, inner);
      el("text", { class: "lz-pin-emoji", "text-anchor": "middle", "dominant-baseline": "central", y: 6 }, inner, s.emoji);
      const arcText = el("text", { class: "lz-pin-arc" }, inner);
      el("textPath", { href: "#lzArc", startOffset: "50%", "text-anchor": "middle" }, arcText, t(s.badge));
      const num = el("g", { class: "lz-pin-num", transform: "translate(86,78)" }, inner);
      el("circle", { r: 52 }, num);
      el("text", { "text-anchor": "middle", "dominant-baseline": "central", y: 3 }, num, s.n);
      if (st.interactive) {
        const go = (e) => { e.stopPropagation(); st.onPin && st.onPin(s.id); };
        g.addEventListener("click", go);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(e); } });
      }
      return g;
    }

    function icon(parent, x, y, kind, cls) {
      const g = placed(parent, x, y, `lz-icon lz-icon-${kind} ${cls || ""}`);
      if (kind === "wc") {
        el("rect", { x: -44, y: -44, width: 88, height: 88, rx: 22 }, g);
        el("text", { "text-anchor": "middle", "dominant-baseline": "central", y: 3 }, g, "WC");
      } else if (kind === "lift") {
        el("rect", { x: -44, y: -44, width: 88, height: 88, rx: 22 }, g);
        el("path", { d: "M-14,-6 L0,-26 L14,-6Z M-14,6 L0,26 L14,6Z", fill: "#fff" }, g);
      } else if (kind === "exit" || kind === "stairs") {
        el("rect", { x: -40, y: -40, width: 80, height: 80, rx: 14 }, g);
        if (kind === "exit") el("path", { d: "M-6,-26a8,8 0 1 0 0.1,0Z M-14,-10 L4,-12 L14,2 L24,-2 M2,-12 L-4,8 L10,18 L8,32 M-4,8 L-18,22", fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        else el("path", { d: "M-26,26 H-12 V12 H2 V-2 H16 V-16 H28", fill: "none", stroke: "#fff", "stroke-width": 8, "stroke-linejoin": "round" }, g);
      }
      return g;
    }

    function compass(parent) {
      const [X, Y] = st.portrait ? [180, 180] : [W.x0 + 230, -110];
      const ang = NORTH_DEG + (st.portrait ? -90 : 0);
      const g = el("g", { class: "lz-compass", transform: `translate(${X},${Y})` }, parent);
      el("circle", { r: 110 }, g);
      const a = el("g", { transform: `rotate(${ang})` }, g);
      el("path", { d: "M0,-88 L30,10 L0,-8 L-30,10Z", class: "lz-compass-n" }, a);
      el("path", { d: "M0,88 L30,-10 L0,8 L-30,-10Z", class: "lz-compass-s" }, a);
      el("text", { y: -100, "text-anchor": "middle", class: "lz-compass-label" }, a, "N");
    }

    function groundLabels(parent) {
      const L = st.lang === "nl";
      const rl = label(parent, 1000, -545, "Hengelosestraat", "lz-road-label");
      if (st.portrait) rl.firstChild && rl.querySelector("text").setAttribute("transform", "rotate(-90)");
      label(parent, 2625, -275, L ? "Parkeren · geen ingang 🚫" : "Car park · no entrance 🚫", "lz-ground-tag");
      label(parent, 2200, 1320, L ? "O&O-plein" : "O&O square", "lz-ground-tag lz-big-ground");
      label(parent, 2805, 1730, L ? "↓ Naar de Waaier (verzamelpunt)" : "↓ To the Waaier (assembly point)", "lz-ground-tag lz-assembly-tag");
    }

    function wingTags(parent, f) {
      C.wings.forEach((w) => {
        const cx = (Math.max(w.x0, 0) + Math.min(w.x1, 4500)) / 2;
        label(parent, cx, -150, `${f}${w.d}xx`, "lz-wing-tag");
      });
    }

    function buildMarks() {
      marks.innerHTML = "";
      const showFloors = st.showAllFloors ? [1, 2] : [st.floor];
      if (!st.showAllFloors) groundLabels(marks);
      compass(marks);
      showFloors.forEach((f) => {
        const fg = el("g", { class: `lz-marks lz-marks-${f}` }, marks);
        if (!st.showAllFloors) wingTags(fg, f);
        (C.labels[f] || []).forEach((l) => label(fg, l.x, l.y, t(l), `lz-zone-label${l.big ? " big" : ""}${l.small ? " small" : ""}`));
        const fac = el("g", { class: "lz-layer lz-layer-facilities" }, fg);
        (C.facilities[f] || []).forEach((it) => icon(fac, it.x, it.y, it.t));
        const ex = el("g", { class: "lz-layer lz-layer-exits" }, fg);
        (C.exits[f] || []).forEach(([x, y, k]) => icon(ex, x, y, k === "stairs" ? "stairs" : "exit", k === "main" ? "is-main" : ""));
        // main stairs connector
        const ms = C.mainStairs[f];
        if (ms && !st.showAllFloors) {
          const g = placed(fg, ms[0], ms[1], "lz-stairs-btn", { tabindex: st.interactive ? 0 : null, role: st.interactive ? "button" : null });
          el("rect", { x: -60, y: -60, width: 120, height: 120, rx: 30 }, g);
          el("path", { d: "M-34,34 H-16 V14 H4 V-6 H22 V-26 H36", fill: "none", stroke: "#fff", "stroke-width": 10, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
          el("path", { d: f === 1 ? "M28,-56 l16,-22 l16,22" : "M28,-78 l16,22 l16,-22", fill: "var(--accent)", stroke: "#fff", "stroke-width": 6, transform: "translate(-6,0)" }, g);
          if (st.interactive) {
            const go = (e) => { e.stopPropagation(); st.onStairs && st.onStairs(f === 1 ? 2 : 1); };
            g.addEventListener("click", go);
            g.addEventListener("keydown", (e) => { if (e.key === "Enter") go(e); });
            el("title", null, g, f === 1 ? C.ui[st.lang].stairsTo2 : C.ui[st.lang].stairsTo1);
          }
        }
        C.stops.filter((s) => s.floor === f).forEach((s) => pin(fg, s));
      });
      applyLayers();
    }

    function applyLayers() {
      svg.classList.toggle("show-facilities", !!st.layers.facilities);
      svg.classList.toggle("show-exits", !!st.layers.exits);
    }

    function build() {
      svg.innerHTML = "";
      const b = base();
      svg.setAttribute("viewBox", `${b.x} ${b.y} ${b.w} ${b.h}`);
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      defs();
      world = el("g", { class: "lz-world", transform: st.portrait ? `matrix(0,-1,1,0,${-W.y0},${W.x1})` : null }, svg);
      landscape(world);
      const floors = el("g", { class: "lz-floors" }, world);
      if (st.showAllFloors) {
        building(floors, 1);
      } else {
        building(floors, 1);
        building(floors, 2);
      }
      marks = el("g", { class: "lz-marklayer" }, svg);
      setFloor(st.floor, true);
      buildMarks();
    }

    function setFloor(f, silent) {
      st.floor = f;
      svg.querySelectorAll(".lz-floor").forEach((g) => {
        const n = +g.dataset.floor;
        g.classList.toggle("is-active", n === f);
        g.classList.toggle("is-below", n < f);
        g.classList.toggle("is-above", n > f);
      });
      svg.dataset.floor = f;
      if (!silent) buildMarks();
    }

    function setPinScale(k) {
      pinScale = k;
      svg.querySelectorAll(".lz-marklayer [data-x]").forEach((g) => {
        g.setAttribute("transform", `translate(${g.dataset.x},${g.dataset.y}) scale(${k})`);
      });
    }

    function select(id) {
      st.selected = id;
      svg.querySelectorAll(".lz-pin").forEach((g) => g.classList.toggle("is-selected", g.dataset.id === id));
      const sel = svg.querySelector(`.lz-pin[data-id="${id}"]`);
      if (sel) sel.parentNode.appendChild(sel); // bring to front
    }

    function highlight(h) {
      svg.querySelectorAll(".lz-highlight").forEach((g) => (g.innerHTML = ""));
      svg.querySelectorAll(".lz-room-pin").forEach((g) => g.remove());
      if (!h) return;
      const fl = svg.querySelector(`.lz-floor-${h.floor} .lz-highlight`);
      if (h.wing && fl) {
        const w = C.wings.find((x) => x.d === h.wing);
        el("rect", { x: w.x0, y: -50, width: w.x1 - w.x0, height: 1300, class: "lz-wing-band" }, fl);
      }
      if (h.x !== undefined) {
        const g = placed(marks, h.x, h.y, "lz-room-pin");
        el("circle", { r: 70, class: "lz-room-pin-pulse" }, g);
        el("path", { d: "M0,0 C-40,-60 -70,-90 -70,-130 A70,70 0 1 1 70,-130 C70,-90 40,-60 0,0Z", class: "lz-room-pin-shape" }, g);
        el("text", { y: -128, "text-anchor": "middle", "dominant-baseline": "central", class: "lz-room-pin-text" }, g, h.room);
      }
    }

    function stopPos(id) {
      const s = C.stops.find((x) => x.id === id);
      return s ? P(s.x, s.y) : null;
    }

    build();
    return {
      el: svg, base, build, setFloor, select, highlight, stopPos, setPinScale, pinScaleNow, project: P,
      get floor() { return st.floor; },
      setLang(l) { st.lang = l; buildMarks(); if (st.selected) select(st.selected); },
      setPortrait(p) { if (p !== st.portrait) { st.portrait = p; build(); if (st.selected) select(st.selected); } },
      setLayer(name, on) { st.layers[name] = on; applyLayers(); },
      get portrait() { return st.portrait; }
    };
  }

  window.LZMap = { createMap, WORLD: W };
})();
