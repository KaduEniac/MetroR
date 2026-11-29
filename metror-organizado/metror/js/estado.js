// Estado compartilhado entre os arquivos.

// ---------- Índice: S = estação -> linhas que passam nela; keys = estações em ordem alfabética ----------
const S = {};
L.forEach((l, i) =>
  l.st.forEach((s) => {
    (S[K(s)] = S[K(s)] || new Set()).add(i);
  }),
);
const keys = Object.keys(S).sort((a, b) => a.localeCompare(b, "pt"));

// ---------- cl = linha selecionada (índice em L); cs = estação selecionada ----------
let cl = 0,
  cs = K(L[0].st[0]);

// ---------- Z = zoom do mapa (%); md = 1 quando o mapa precisa ser redesenhado ----------
let Z = 100,
  md = 1;

// ---------- RT = texto da rota para compartilhar; TC = custo da baldeação; fv = favoritas ----------
let RT = "",
  TC = 6,
  fv = [];
try {
  fv = JSON.parse(localStorage.getItem("fav") || "[]").filter((k) => S[k]);
} catch (e) {}
