// Navegação, tema, aviso de conexão e inicialização. Deve ser o último script.

// ---------- Tema claro/escuro ----------
$("th").onclick = () => {
  const r = document.documentElement,
    d = r.dataset.theme
      ? r.dataset.theme == "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = d ? "light" : "dark";
};

// ---------- Aviso de "sem internet" ----------
const od = () => $("of").classList.toggle("hid", navigator.onLine);
addEventListener("online", od);
addEventListener("offline", od);
od();

// ---------- Acessibilidade e estado inicial dos botões ----------
document.querySelectorAll("main").forEach((m) => (m.tabIndex = -1));
document
  .querySelectorAll(".vb,[data-s]")
  .forEach((x) => x.setAttribute("aria-pressed", x.classList.contains("on")));
$("sk").onclick = () => document.querySelector("main:not(.hid)").focus();
document.querySelectorAll("[data-z]")[0].disabled = true;

// Rotas por hash
function nav() {
  const h = location.hash.slice(1),
    v = h == "sobre" || h == "contato" ? h : "home";
  ["home", "sobre", "contato"].forEach((x) => $("v-" + x).classList.toggle("hid", x != v));
  document.querySelectorAll("nav a").forEach((a) => {
    const o = a.dataset.n == (h == "mapa" ? "mapa" : v);
    a.classList.toggle("on", o);
    o ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  document.title =
    ({ sobre: "Sobre o projeto", contato: "Fale conosco" }[v] || "Mapa e rotas") + " · MetroR";
  if (h == "mapa") $("mapa").scrollIntoView();
  else window.scrollTo(0, 0);
}
addEventListener("hashchange", () => {
  nav();
  if (location.hash != "#mapa")
    document.querySelector("main:not(.hid)").focus({ preventScroll: true });
});

// ---------- Inicialização ----------
rf();
draw();
nav();
(window.requestIdleCallback || setTimeout)(() => $("go").onclick());
