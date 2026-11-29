// Funções auxiliares usadas em várias partes do site.

// ---------- $: atalho para getElementById ----------
const $ = (i) => document.getElementById(i);

// ---------- K: devolve o nome unificado da estação ----------
const K = (n) => A[n] || n;

// ---------- tc: escolhe texto claro ou escuro conforme a cor de fundo ----------
const tc = (c) => {
  const v = parseInt(c.slice(1), 16),
    f = (x) => {
      x /= 255;
      return x <= 0.04 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    },
    y = 0.2126 * f(v >> 16) + 0.7152 * f((v >> 8) & 255) + 0.0722 * f(v & 255) + 0.05;
  return 1.05 / y >= y / 0.061 ? "#fff" : "#141d1c";
};

// ---------- tag: etiqueta colorida de uma linha ----------
const tag = (i) =>
  `<span class="tag" style="background:${L[i].cor};color:${tc(L[i].cor)}">L${L[i].n}</span>`;

// ---------- nz: remove acentos e põe em minúsculas (usado na busca) ----------
const nz = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// ---------- SM: rolagem suave, respeitando "reduzir movimento" ----------
function SM() {
  return matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth";
}
