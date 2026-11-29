// Busca de estações e estações favoritas.

// ---------- Busca ----------
$("q").oninput = (e) => {
  const v = nz(e.target.value.trim()),
    r = $("res");
  const f = v
    ? keys
        .filter(
          (k) =>
            nz(k).includes(v) || Object.entries(A).some(([a, b]) => b == k && nz(a).includes(v)),
        )
        .slice(0, 6)
    : [];
  r.classList.toggle("hid", !f.length);
  $("q").setAttribute("aria-expanded", f.length ? "true" : "false");
  r.innerHTML = f
    .map(
      (k) =>
        `<button role="option" data-k="${k}">${k}<span>${[...S[k]].map((i) => "L" + L[i].n).join(" ")}</span></button>`,
    )
    .join("");
};
$("res").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  cs = b.dataset.k;
  cl = [...S[cs]][0];
  $("res").classList.add("hid");
  $("q").value = "";
  draw();
  location.hash = "mapa";
  $("mapa").scrollIntoView({ behavior: SM() });
};

// ---------- Navegação por teclado ----------
$("q").onkeydown = (e) => {
  if (e.key == "Enter") {
    const b = $("res").querySelector("button");
    if (b) b.click();
  } else if (e.key == "Escape") $("res").classList.add("hid");
  else if (e.key == "ArrowDown") {
    const b = $("res").querySelector("button");
    if (b) {
      e.preventDefault();
      b.focus();
    }
  }
};
$("res").onkeydown = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (e.key == "ArrowDown") {
    e.preventDefault();
    (b.nextElementSibling || b).focus();
  } else if (e.key == "ArrowUp") {
    e.preventDefault();
    (b.previousElementSibling || $("q")).focus();
  } else if (e.key == "Escape") {
    $("res").classList.add("hid");
    $("q").focus();
  }
};

// ---------- Favoritas (salvas no navegador) ----------
function sf() {
  try {
    localStorage.setItem("fav", JSON.stringify(fv));
  } catch (e) {}
}
function rf() {
  $("fv").innerHTML = fv.length
    ? '<span class="eb" style="align-self:center">Favoritas</span>' +
      fv.map((k) => `<button class="fb" data-k="${k}">★ ${k}</button>`).join("")
    : "";
}
function pk(k) {
  cs = k;
  cl = [...S[k]][0];
  draw();
  location.hash = "mapa";
  $("mapa").scrollIntoView({ behavior: SM() });
}
$("fv").onclick = (e) => {
  const b = e.target.closest(".fb");
  if (b) pk(b.dataset.k);
};
