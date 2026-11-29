// Mapa desenhado em SVG, mapa oficial e controles de zoom.

// ---------- Desenho do mapa ----------
function drawMap() {
  md = 0;
  const ln = [],
    cp = [],
    dt = [],
    lb = [],
    pos = {};
  L.forEach((l, i) => {
    const p = G[l.n],
      cu = [0];
    for (let j = 1; j < p.length; j++)
      cu.push(cu[j - 1] + Math.hypot(p[j][1] - p[j - 1][1], p[j][2] - p[j - 1][2]));
    const an = [];
    p.forEach((q, j) => {
      if (q[0]) an.push([l.st.indexOf(q[0]), cu[j]]);
    });
    const at = (u) => {
      let j = 1;
      while (j < p.length - 1 && cu[j] < u) j++;
      const a = p[j - 1],
        b = p[j],
        t = (u - cu[j - 1]) / (cu[j] - cu[j - 1] || 1);
      return [
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        Math.atan2(b[2] - a[2], b[1] - a[1]),
      ];
    };
    ln.push(
      `<path d="M${p.map((q) => q[1] + " " + q[2]).join("L")}" fill="none" stroke="${l.cor}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
    l.st.forEach((s, j) => {
      let k = 0;
      while (k < an.length - 2 && an[k + 1][0] < j) k++;
      const a = an[k],
        b = an[k + 1],
        [x, y, r] = at(a[1] + ((b[1] - a[1]) * (j - a[0])) / (b[0] - a[0] || 1)),
        key = K(s);
      (pos[key] = pos[key] || []).push({ x, y, r, i, s, e: j == 0 || j == l.st.length - 1 });
    });
    const dx = p[1][1] - p[0][1],
      dy = p[1][2] - p[0][2],
      d = Math.hypot(dx, dy) || 1,
      bx = p[0][1] - (dx / d) * 32,
      by = p[0][2] - (dy / d) * 32;
    lb.push(
      `<rect x="${bx - 16}" y="${by - 14}" width="32" height="28" rx="4" fill="${l.cor}"/><text x="${bx}" y="${by + 7}" text-anchor="middle" style="fill:${tc(l.cor)};font:700 19px sans-serif">${l.n}</text>`,
    );
  });
  [
    [
      [860, 370],
      [850, 310],
      [835, 255],
      [820, 200],
    ],
    [
      [885, 745],
      [938, 809],
      [1010, 860],
      [1050, 890],
      [1088, 922],
    ],
  ].forEach((q) =>
    ln.unshift(
      `<path d="M${q.map((p) => p.join(" ")).join("L")}" fill="none" stroke="#f58220" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 17" opacity=".8"/>`,
    ),
  );
  lb.push(
    `<text x="820" y="178" text-anchor="middle" style="font:600 20px 'DM Sans',sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:5px">Brasilândia (em obras)</text><text x="1100" y="952" style="font:600 20px 'DM Sans',sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:5px">L6 até São Joaquim (em obras)</text>`,
  );
  Object.entries(pos).forEach(([k, v]) => {
    const ix = new Set(v.map((o) => o.i)).size > 1,
      sel = k == cs;
    if (ix) {
      let m = [-1, 0, 0];
      v.forEach((a, x) =>
        v.forEach((b, y) => {
          const dd = Math.hypot(a.x - b.x, a.y - b.y);
          if (dd > m[0]) m = [dd, x, y];
        }),
      );
      const a = v[m[1]],
        b = v[m[2]];
      cp.push(
        `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#141d1c" stroke-width="16" stroke-linecap="round"/><line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
      );
    }
    v.forEach((o) =>
      dt.push(
        `<circle cx="${o.x}" cy="${o.y}" r="${sel ? 10 : 7}" fill="${sel ? "#c8f23a" : "#fff"}" stroke="${sel || ix ? "#141d1c" : L[o.i].cor}" stroke-width="${sel ? 3.5 : 2}"/><circle data-k="${k}" cx="${o.x}" cy="${o.y}" r="16" fill="#0000" style="cursor:pointer"><title>${o.s}</title></circle>`,
      ),
    );
    const o = v[0],
      sh = ix || o.e || sel,
      t =
        Math.abs(Math.sin(o.r)) > 0.7
          ? `<text x="${o.x + 15}" y="${o.y + 5}"`
          : `<text transform="translate(${o.x + 4},${o.y - 12}) rotate(-45)"`;
    lb.push(
      `${t} class="${sh ? "" : "al"}" style="font:${sh ? "600 24px" : "500 19px"} 'DM Sans',sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:6px">${k}</text>`,
    );
  });
  const sv = $("sv"),
    sx = sv.scrollLeft,
    sy = sv.scrollTop;
  sv.innerHTML =
    `<svg id="sg" viewBox="0 0 2212 1670" class="${Z >= 200 ? "all" : ""}" style="width:${Z}%;min-width:1100px;display:block">` +
    ln.join("") +
    cp.join("") +
    dt.join("") +
    lb.join("") +
    "</svg>";
  sv.scrollLeft = sx;
  sv.scrollTop = sy;
}
function mp() {
  if (md && !$("pm").classList.contains("hid") && !$("dg").classList.contains("hid")) drawMap();
}

// ---------- Controles ----------
$("sv").onclick = (e) => {
  const c = e.target.closest("circle");
  if (!c) return;
  cs = c.dataset.k;
  cl = [...S[cs]][0];
  draw();
};
$("vw").onclick = (e) => {
  const b = e.target.closest(".vb");
  if (!b) return;
  document.querySelectorAll(".vb").forEach((x) => {
    x.classList.toggle("on", x == b);
    x.setAttribute("aria-pressed", x == b);
  });
  const m = b.dataset.v == "m";
  $("pl").classList.toggle("hid", m);
  $("pm").classList.toggle("hid", !m);
  mp();
};
$("pm").onclick = (e) => {
  const b = e.target.closest("[data-s],[data-z]");
  if (!b) return;
  if (b.dataset.s) {
    document.querySelectorAll("[data-s]").forEach((x) => {
      x.classList.toggle("on", x == b);
      x.setAttribute("aria-pressed", x == b);
    });
    $("om").classList.toggle("hid", b.dataset.s != "o");
    $("dg").classList.toggle("hid", b.dataset.s != "d");
    mp();
  } else {
    Z = b.dataset.z == "0" ? 100 : Math.max(100, Math.min(400, Z + +b.dataset.z * 50));
    $("mi").style.width = Z + "%";
    drawMap();
    const zb = document.querySelectorAll("[data-z]");
    zb[1].textContent = Z + "%";
    zb[1].setAttribute("aria-label", "Zoom " + Z + "%. Tocar para voltar a 100%");
    zb[0].disabled = Z <= 100;
    zb[2].disabled = Z >= 400;
  }
};
$("lo").onclick = () => {
  const m = $("mi");
  m.src = m.dataset.src;
  m.classList.remove("hid");
  $("ol").remove();
};
