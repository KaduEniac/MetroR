# MetroR

Linhas, estações, mapa e planejador de rota do metrô e dos trens metropolitanos de São Paulo.

## Como abrir

Descompacte a pasta e abra o `index.html` no navegador. Mantenha a estrutura de pastas.

## Estrutura

| Arquivo          | O que tem                                           |
| ---------------- | --------------------------------------------------- |
| `index.html`     | Estrutura das páginas (início, sobre e contato)     |
| `css/style.css`  | Todo o visual, dividido em seções                   |
| `js/dados.js`    | Linhas, estações e coordenadas do mapa              |
| `js/utils.js`    | Funções auxiliares                                  |
| `js/estado.js`   | Variáveis compartilhadas (linha, estação, zoom...)  |
| `js/linhas.js`   | Lista de linhas e cartão da estação                 |
| `js/busca.js`    | Busca e favoritas                                   |
| `js/mapa.js`     | Mapa em SVG, mapa oficial e zoom                    |
| `js/rotas.js`    | Planejador de rota                                  |
| `js/contato.js`  | Formulário de contato                               |
| `js/app.js`      | Navegação, tema e inicialização                     |

## O que editar

- Estação ou linha: `js/dados.js` (confira também as coordenadas em `G`).
- Cores do site: variáveis no começo de `css/style.css`.
- A ordem dos `<script>` no `index.html` importa: `dados`, `utils` e `estado` vêm primeiro,
  e `app` por último.

## Pendências (já existiam no código original)

- A imagem do mapa oficial aponta para `/_blob/...`, um endereço da hospedagem. Fora dela não
  carrega: salve a imagem em uma pasta `img/` e ajuste o `data-src` no `index.html`.
- A fonte "DM Sans" é citada no CSS, mas não é carregada; quem não a tiver instalada vê a fonte
  do sistema.
- O formulário de contato salva as mensagens só no navegador; nada é enviado.
- O link "GitHub / MetroR" leva à própria página de contato.
