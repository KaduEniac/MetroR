// Planejador de rota.

// ---------- Opções de origem e destino ----------
$("o").innerHTML = $("d").innerHTML = keys.map((k) => `<option>${k}</option>`).join("");
$("o").value = "Luz";
$("d").value = "Aeroporto-Guarulhos";

// Grafo para o planejador: cada estação de cada linha é um nó; baldeação entre nós com o mesmo nome.
const N = [];
L.forEach((l, i) => l.st.forEach((s) => N.push({ l: i, s, k: K(s) })));
const adj = N.map(() => []),
  by = {};
N.forEach((a, i) => {
  if (N[i + 1] && N[i + 1].l == a.l) {
    adj[i].push([i + 1, 2.6]);
    adj[i + 1].push([i, 2.6]);
  }
  (by[a.k] = by[a.k] || []).push(i);
});
Object.values(by).forEach((g) =>
  g.forEach((a) =>
    g.forEach((b) => {
      if (a != b) adj[a].push([b, 6]);
    }),
  ),
);

// ---------- route: caminho de menor custo (algoritmo de Dijkstra) ----------
function route(o, d) {
  const D = N.map(() => 1e9),
    P = N.map(() => -1),
    vis = [];
  by[o].forEach((i) => (D[i] = 0));
  for (;;) {
    let u = -1;
    D.forEach((x, i) => {
      if (!vis[i] && (u < 0 || x < D[u])) u = i;
    });
    if (u < 0 || D[u] >= 1e9) break;
    vis[u] = 1;
    adj[u].forEach(([v, c]) => {
      c = c == 6 ? TC : c;
      if (D[u] + c < D[v]) {
        D[v] = D[u] + c;
        P[v] = u;
      }
    });
  }
  let e = by[d].reduce((a, b) => (D[b] < D[a] ? b : a)),
    p = [];
  for (; e >= 0; e = P[e]) p.unshift(N[e]);
  const t = Math.round(p.reduce((s, n, i) => (i ? s + (n.l == p[i - 1].l ? 2.6 : 6) : s), 0));
  return { p, t };
}

// ---------- Exibição do resultado ----------
$("go").onclick = () => {
  const o = $("o").value,
    d = $("d").value,
    r = $("rota");
  r.classList.remove("hid");
  if (o == d) {
    r.innerHTML = "Origem e destino são a mesma estação.";
    return;
  }
  const { p, t } = route(o, d),
    seg = [];
  p.forEach((n) => {
    const s = seg[seg.length - 1];
    if (s && s.l == n.l) s.e.push(n.s);
    else seg.push({ l: n.l, e: [n.s] });
  });
  const sg = seg.filter((s) => s.e.length > 1);
  r.innerHTML = `<b>${o} → ${d}</b> <span style="color:var(--mut);font-size:13px">· cerca de ${t} min · ${sg.length - 1} baldeação(ões) · estimativa</span><ol style="margin-top:10px">${sg.map((s) => `<li>${tag(s.l)}<span>Pegue a Linha ${L[s.l].n}-${L[s.l].nome} de <b>${s.e[0]}</b> até <b>${s.e[s.e.length - 1]}</b> (${s.e.length - 1} ${s.e.length == 2 ? "parada" : "paradas"})</span></li>`).join("")}</ol><button class="btn" id="cp" style="margin-top:12px;padding:8px 12px;font-size:12px">Compartilhar rota</button>`;
  RT =
    o +
    " → " +
    d +
    " (cerca de " +
    t +
    " min)\n" +
    sg
      .map(
        (s) =>
          "Linha " + L[s.l].n + "-" + L[s.l].nome + ": " + s.e[0] + " → " + s.e[s.e.length - 1],
      )
      .join("\n");
};

// ---------- Controles e compartilhamento ----------
$("sw").onclick = () => {
  const t = $("o").value;
  $("o").value = $("d").value;
  $("d").value = t;
  $("go").onclick();
};
$("o").onchange = $("d").onchange = () => $("go").onclick();
$("pf").onchange = () => {
  TC = +$("pf").value;
  $("go").onclick();
};
$("rota").onclick = (e) => {
  const b = e.target.closest("#cp");
  if (!b) return;
  (async () => {
    let k = 0;
    try {
      if (navigator.share) {
        await navigator.share({ text: RT });
        k = 1;
      }
    } catch (x) {
      k = x && x.name == "AbortError" ? 2 : 0;
    }
    if (!k) {
      try {
        await navigator.clipboard.writeText(RT);
        k = 1;
      } catch (x) {}
    }
    if (k != 2) {
      b.textContent = k ? "Pronto!" : "Não foi possível copiar";
      setTimeout(() => {
        b.textContent = "Compartilhar rota";
      }, 1800);
    }
  })();
};
