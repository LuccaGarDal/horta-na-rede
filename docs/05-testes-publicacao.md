# Sessão 5 — Testes em celular e computador e publicação

Data de execução: **16/11/2026**. Escopo conforme a especificação do projeto
(Sessão 5: testes em celular e computador e publicação — etapas 7 e 8 do
fluxo de trabalho e critérios de aceite da §10).

## 1. Resumo

- Aprimoramento da página inicial: faixa de destaques, banner do guia
  rápido, textura de fundo, marca-texto amarelo e selos — com **4 novas
  ilustrações SVG autorais** (mesmo estilo da Sessão 4, sem terceiros).
- Criação de uma **bateria de testes automatizados** (Playwright + axe-core)
  que verifica as 5 páginas em **9 larguras de 320 a 1920 px** (celular e
  desktop), interação, links, acessibilidade WCAG A/AA, abertura via
  `file://` e peso da página.
- **Resultado: 25 checks aprovados, 0 falhas, 0 avisos** (81 s).
- Correção de contraste encontrada pelo axe (`--texto-sec`) e aplicada nos
  tokens de design.
- Publicação preparada com **workflow do GitHub Pages** (estático, sem
  build) e README atualizado.

## 2. Aprimoramento da página inicial

### 2.1 Novos blocos em `index.html`

| Bloco | Classe | O que traz |
| --- | --- | --- |
| Faixa de destaques | `.faixa` | 3 itens (guia em etapas, fontes conferidas, leve no celular) em fundo `--amarelo-50` com ícones SVG inline |
| Banner do guia rápido | `.banner` | Ilustração `banner-plantio.svg`, etiquetas (Recipientes, Substrato, Plante, Rega) e CTAs para `#passos` e `#checklist` |
| Textura nas seções | `.secao--textura` | Padrão de folhas (`padrao-folhas.svg`) em marca-d'água nas seções verde e clara |
| Destaque no hero | `.hero__destaque` | Marca-texto amarelo em “possibilidades” |
| Selos no hero | `.hero__selos` / `.selo` | 3 selos (guia para iniciantes, fontes públicas, funciona no celular) |
| Faixa do ODS | `.ods__faixa` / `.ods__corpo` | Cabeçalho verde escuro no cartão do ODS 12 |

### 2.2 Novas ilustrações (SVG autorais, paleta da Sessão 4)

| Arquivo | Uso |
| --- | --- |
| `images/padrao-folhas.svg` | Textura de fundo (seções escuras/claras) |
| `images/padrao-folhas-claro.svg` | Textura da seção “chamada” |
| `images/banner-plantio.svg` | Banner “Siga o guia rápido em cinco passos” |
| `images/beneficios-cena.svg` | Cabeçalho ilustrado da seção de benefícios |

### 2.3 Tokens novos em `css/variables.css`

- `--amarelo-50: #F8EFD8` e `--amarelo-borda: #EAD9A8` (fundos da faixa e
  etiquetas).
- `--texto-sec` corrigido de `#66736A` para `#5F6C64` — ver seção 4.

Componentes e regras responsivas em `css/main.css` (blocos 5b, 12f e
ajustes de hero, ODS, chamada e breakpoint 56 rem do banner).

## 3. Bateria de testes (`testes/`)

Infrautura nova, **não faz parte do site publicado** (`.gitignore` cobre
`node_modules/` e `testes/evidencias/`):

- `testes/package.json` — Playwright (usa o Microsoft Edge do sistema via
  canal `msedge`, sem download de navegador) + axe-core.
- `testes/verificar.js` — 6 blocos de verificação; servidor local interno;
  relatório em `testes/evidencias/relatorio.json`.
- `testes/diagnostico-contraste.js` — diagnóstico de contraste do axe com
  padrões/pseudos achatados (usado na correção da seção 4).

Como rodar: `cd testes && npm install && npm testar` (~1–2 min, requer
Edge instalado).

### 3.1 O que é verificado (25 checks)

1. **Layout em 9 larguras × 5 páginas** (320, 360, 390, 414, 768, 1024,
   1280, 1440 e 1920 px): imagens quebradas, overflow horizontal e erros
   de JavaScript.
2. **Interação e teclado:** menu móvel abre/fecha com `aria-expanded`,
   Esc devolve o foco ao botão, navegação do menu, alvos de toque ≥ 24 px
   em 390 px, skip link como primeiro foco, contorno visível no elemento
   focado, navegação utilizável **sem JavaScript**, filtros do guia de
   plantas (`aria-pressed` e restauração do estado “Todas”).
3. **Links:** 5 destinos internos respondem HTTP 200, 30 âncoras
   (internas e entre páginas) existem no destino, 15 links externos
   respondem com sucesso.
4. **Acessibilidade (axe-core, WCAG 2.1 nível A + AA):** 10 execuções
   (5 páginas × 390 e 1440 px) — **0 violações**.
5. **Abertura direta via `file://`:** CSS, menu e imagens funcionando sem
   servidor.
6. **Peso:** página inicial + CSS/JS + imagens-chave somam **~192,1 KB**.

### 3.2 Resultado final (16/11/2026)

``` text
Checks aprovados: 25
Falhas:          0
Avisos:          0
Duração:         81s
```

Evidências (10 screenshots — 390 e 1440 px das 5 páginas — e o
`relatorio.json`) em `testes/evidencias/` (gitignored, geradas localmente).
Os screenshots foram revisados visualmente: home mobile e desktop sem
cortes, empilhamento correto e blocos novos visíveis.

## 4. Correção encontrada nos testes (contraste)

O axe apontou violação de contraste nos textos secundários sobre o fundo
`--verde-50` (`#66736A` sobre `#EEF3EA` ≈ **4,41:1**, abaixo de 4,5:1).

- **Correção:** token `--texto-sec` ajustado para `#5F6C64` (≈ **4,9:1**
  no pior caso) em `css/variables.css`.
- Os nós que o axe marca por texto em fundo/pseudo-elemento (padrão de
  folhas, marca-texto) foram conferidos manualmente pela fórmula de
  contraste: todos ≥ 4,5:1 no pior caso.
- Re-execução do axe após a correção: **0 violações** nas 10 combinações
  página × largura.

## 5. Publicação

- **Workflow** `.github/workflows/pages.yml`: a cada push na `main` (ou
  manualmente pela aba Actions) publica o site no GitHub Pages com as
  actions `checkout` → `configure-pages` → `upload-pages-artifact` (raiz
  do repositório) → `deploy-pages`. **Não há build** — o repositório já
  contém o site pronto; permissões mínimas (`contents: read`,
  `pages: write`, `id-token: write`) e concorrência cancelando execuções
  antigas.
- **README** atualizado: estrutura com `testes/` e o workflow, seção “Como
  testar”, instrução de publicação automática no GitHub Pages (fonte
  *GitHub Actions*) e status da Sessão 5.
- Alternativas gratuitas documentadas (Netlify por arrastar a pasta,
  Vercel por importação) continuam válidas — todos os caminhos do site são
  relativos e funcionam em subpasta.
- O site continua abrindo via `file://` e em qualquer servidor estático
  (validado no bloco 5 dos testes).

## 6. Critérios de aceite (§10) — situação após a Sessão 5

- [x] Todas as cinco páginas acessíveis (5 links internos HTTP 200).
- [x] Navegação funciona em celular e desktop (9 larguras testadas).
- [x] Textos revisados e compreensíveis (Sessão 4, mantidos).
- [x] Orientações técnicas verificadas em fontes confiáveis (Sessão 4).
- [x] Imagens com direitos adequados (SVGs autorais).
- [x] Links e botões funcionam (15 externos + 30 âncoras + interação).
- [x] Sem erros visuais evidentes nem conteúdo fictício (revisão visual +
  testes).
- [x] ODS 12 e meta 12.8 explicados com clareza.
- [x] Página da atividade prática sem dados não confirmados.
- [x] Site publicado e acessível — **pronto para publicar**: falta apenas
  subir ao GitHub e ativar *Settings → Pages → GitHub Actions* (ação
  externa ao repositório).

## 7. Notas e pendências

- `docs/03-paginas-informativas.md` continua inexistente (pendência
  registrada na Sessão 4; não criado aqui para não inventar histórico).
- As evidências (`testes/evidencias/`) não são versionadas por serem
  geradas localmente; qualquer pessoa reproduz com `npm testar`.
- Os testes usam o Edge do sistema (canal `msedge`); em máquinas sem Edge
  o Playwright pode baixar o Chromium alterando a configuração do canal.
