// Explorador de linhas: botões, lista de estações e cartão da estação.

// ---------- Montagem inicial ----------
$("ne").textContent = keys.length;
$("nl").textContent = $("nl2").textContent = L.filter((l) => l.n.slice(-1) != "R").length;
$("chips").innerHTML = L.map((l, i) =>
  l.n.slice(-1) == "R"
    ? ""
    : `<button class="ch" data-i="${i}" aria-label="Linha ${l.n} ${l.nome}" style="background:${l.cor};color:${tc(l.cor)}">L${l.n}</button>`,
).join("");

// ---------- draw: redesenha a linha e a estação selecionadas ----------
function draw() {
  document.querySelectorAll(".ch").forEach((b) => {
    const o = +b.dataset.i == cl;
    b.classList.toggle("on", o);
    b.setAttribute("aria-pressed", o);
  });
  const l = L[cl];
  md = 1;
  mp();
  $("li").innerHTML =
    `<div style="font-size:12px;color:var(--mut);margin:-2px 0 10px"><b style="color:var(--ink)">Linha ${l.n}-${l.nome}</b> · ${l.op} · ${l.st.length} estações · ${l.st[0]} ↔ ${l.st[l.st.length - 1]}${l.nt ? `<br>${l.nt}` : ""}${l.fu.length ? `<br><b style="color:var(--ink)">Em obras:</b> ${l.fu.join(", ")}` : ""}</div>`;
  const ls0 = $("lst").scrollTop;
  $("lst").innerHTML = l.st
    .map((s) => {
      const k = K(s),
        o = [...S[k]].filter((i) => i != cl);
      return `<button class="row${k == cs ? " sel" : ""}" data-k="${k}" aria-pressed="${k == cs}" style="--c:${l.cor}"><span class="d" style="border-color:${l.cor}"></span>${s}<span class="mini">${o.map((i) => `<span style="background:${L[i].cor};color:${tc(L[i].cor)}">${L[i].n}</span>`).join("")}</span></button>`;
    })
    .join("");
  $("lst").scrollTop = ls0;
  const ls = [...S[cs]],
    i0 = ls.includes(cl) ? cl : ls[0],
    st = L[i0].st,
    m = new Date(),
    h = m.getHours(),
    mi = m.getMinutes();
  const rush = (h >= 6 && h < 10) || (h >= 17 && h < 20),
    lv = Math.min(2, (rush ? 1 : 0) + (ls.length > 1 ? 1 : 0)),
    pos = [12, 50, 88][lv];
  $("st").innerHTML =
    `<div class="eb">Estação selecionada</div><h2 style="font-size:28px;margin:8px 0">${cs}</h2><div class="chips st">${ls.map(tag).join("")}</div>
 <div style="font-size:13px"><span class="ok"></span>Operação normal <small style="color:var(--mut)">(demonstrativo)</small></div><hr style="border:0;border-top:1px solid var(--ln);margin:14px 0">
 <div style="display:flex;justify-content:space-between"><b style="font-size:12px">Próximas chegadas</b><span class="eb">estimadas</span></div>
 <div class="arr"><span>Sentido ${st[st.length - 1]}</span><b>${((mi * 7) % 8) + 2} min</b></div><div class="arr"><span>Sentido ${st[0]}</span><b>${((mi * 5) % 9) + 4} min</b></div>
 <b style="font-size:12px">Lotação estimada</b> <span style="float:right;font-size:11px;color:var(--mut)">${["Tranquila", "Moderada", "Cheia"][lv]}</span><div class="bar"><i style="left:${pos}%"></i></div>
 <div class="f" style="margin-top:12px"><button class="btn" data-a="o" style="padding:8px 12px;font-size:12px">Usar como origem</button><button class="btn" data-a="d" style="padding:8px 12px;font-size:12px">Usar como destino</button><button class="btn" data-a="f" style="padding:8px 12px;font-size:12px">${fv.includes(cs) ? "★ Remover favorita" : "☆ Favoritar"}</button><button class="btn" data-a="e" style="padding:8px 12px;font-size:12px;background:var(--sage);color:var(--ink)">Reportar erro</button></div><div class="note">Linhas, estações e conexões vêm de dados públicos de referência. Horários e lotação são estimativas demonstrativas até que fontes oficiais em tempo real sejam integradas.</div>`;
}

// ---------- Cliques ----------
$("chips").onclick = (e) => {
  const b = e.target.closest(".ch");
  if (b) {
    cl = +b.dataset.i;
    cs = K(L[cl].st[0]);
    $("lst").scrollTop = 0;
    draw();
  }
};
$("lst").onclick = (e) => {
  const b = e.target.closest(".row");
  if (b) {
    cs = b.dataset.k;
    draw();
  }
};
$("st").onclick = (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = b.dataset.a;
  if (a == "f") {
    fv = fv.includes(cs) ? fv.filter((x) => x != cs) : [...fv, cs].slice(-8);
    sf();
    rf();
    draw();
    document.querySelector('#st [data-a="f"]').focus();
    return;
  }
  if (a == "e") {
    $("ca").value = "Erro nos dados";
    $("cm").value = "Estação: " + cs + "\nO que está errado: ";
    location.hash = "contato";
    return;
  }
  $(a).value = cs;
  $("go").onclick();
  $("rota").scrollIntoView({ behavior: SM(), block: "center" });
};
