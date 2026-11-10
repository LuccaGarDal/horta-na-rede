# Sessão 2 — Identidade visual e protótipo da página inicial

> Horta na Rede · Especificação §6 e §9 (Etapa 3) · Registro em 10/11/2026

## 1. Direção visual

**Natural, editorial, acolhedor e confiável** — sem aparência infantil, sem
visual de painel administrativo. O site deve parecer um pequeno portal
educativo real (§14).

**Palavras-chave:** leve, organizado, acessível, sustentável.

## 2. Paleta de cores (tokens em `css/variables.css`)

Cores da especificação §6.2, com dois tons derivados para garantir contraste:

| Token | Hex | Uso | Contraste verificado |
|---|---|---|---|
| `--verde-900` | `#285943` | Títulos de destaque, **fundo do cabeçalho e do menu móvel**, navegação ativa, botões primários, faixa escura | 8.0:1 com branco; ~7:1 com creme (AA) |
| `--verde-700` | `#4A7554` | **Derivado** — texto de links e rótulos sobre fundos claros | 5.0:1 sobre creme (AA) |
| `--verde-600` | `#5F8D68` | Ícones, bordas de hover, detalhes (não usado em corpo de texto) | 3.4:1 — apenas elementos não textuais |
| `--verde-50` | `#EEF3EA` | Fundo alternativo de seções | — |
| `--creme` | `#FAF9F4` | Fundo principal | — |
| `--amarelo` | `#E8C66A` | Selos, detalhes, faixa lateral de avisos, foco em fundo escuro | 8.0:1 com texto grafite |
| `--texto` | `#26332B` | Texto principal | ~13:1 sobre creme |
| `--texto-sec` | `#66736A` | Texto secundário | 4.7:1 sobre creme (AA) |
| `--borda` | `#E2E8DF` | Divisórias e bordas de cards | — |

**Decisão:** apenas **duas cores cromáticas** na paleta (verde + amarelo), como
preconiza a direção visual de 2026. O terracota e a madeira aparecem
**apenas nas ilustrações** (materiais naturais), nunca na interface — o que
mantém a conversa com o tema sem poluir a paleta.

## 3. Tipografia — melhoria em relação à especificação

| | Especificação (§6.3) | Adotado |
|---|---|---|
| Títulos | DM Serif Display, Lora **ou outra serifada legível** | **Fraunces** (variável) |
| Texto | Inter, DM Sans ou equivalente | **Inter** |

**Justificativa da troca (dentro do permitido pela especificação):**

1. Fraunces é **variável** (eixo de peso 100–900 e eixo óptico de tamanho),
   o que permite hierarquia real entre h1, h2 e h3 sem uma segunda família;
2. suas serifs “macias” e o eixo óptico transmitem **calor orgânico**, mais
   próximo do tema (terra, plantas, cuidado) que o alto contraste “didone”
   da DM Serif Display;
3.DM Serif Display tem apenas um peso, o que empobrece títulos de card.

**Alternativas da especificação permanecem válidas** caso se queira
experimentar: DM Serif Display (mais editorial/formal) e Lora (mais clássica).

**Escala (fluida, `clamp()`):**

| Papel | Faixa |
|---|---|
| Display (h1 do hero) | 40 → 64px |
| Título de página (h1 interno) | 32 → 48px |
| Título de seção (h2) | 28 → 40px |
| Subtítulo (h3) | 20 → 24px |
| Corpo | 17 → 18px (≥16px sempre) |
| Legendas/rodapé | 15px |

- Relação display : corpo ≥ 3× no desktop ✓
- Medida de leitura: `68ch` (~720px) para textos longos ✓
- Entrelinha 1.65; pesos usados: 400/500/600/700 (máx. 4 por família) ✓

## 4. Layout e grid

- Container único: **1160px** (`min(100% - 2.5rem, 1160px)`) + medida de
  texto — apenas 2 larguras por página ✓
- Ritmo de seção: **64px (mobile) → 120px (desktop)** (`--secao`)
- **Ritmo visual alternado** nas seções da home:
  creme → creme → verde-50 → creme → verde-900 (faixa escura) → verde-50 (rodapé)
- Hero e seção do projeto em **duas colunas assimétricas** (1.08fr / 1fr),
  evitando o 50/50 estático
- Cards: cantos de 16px, borda 1px, sombra discreta e elevação no hover
- Sombras: apenas **3 níveis** no sistema

## 5. Componentes implementados

| Componente | Arquivo | Observações |
|---|---|---|
| Cabeçalho fixo | `.cabecalho` | **Fundo verde-900 (`#285943`)**, alinhado ao §6.2 (“usar o verde escuro em títulos, navegação e botões principais”); marca e links em creme; estado ativo com peso + sublinhado/fundo claro + marcador amarelo + `aria-current`; sombra escura sutil ao rolar |
| Menu responsivo | `.menu` + `js/main.js` | Botão com borda creme/âmbar e `aria-expanded`; painel móvel **no mesmo verde escuro**; fecha com Esc, clique fora ou seleção; **funciona sem JS** (lista visível) |
| Botões | `.btn--primario / --secundario / --amarelo` | Pill, estados hover/foco visíveis |
| Hero | `.hero` | Duas colunas + chapa decorativa deslocada atrás da ilustração |
| Card de guia | `.card` | Ícone em quadradinho, link com seta animada; **card inteiro clicável** (link estendido) |
| Cartão de dica | `.dica` | Ícone circular, usado nos benefícios |
| Lista de passos | `.passos` | Numeración por CSS `counter` (sem número duplicado para leitores de tela) |
| Cartão ODS | `.ods` | Selo amarelo, citação literal da meta 12.8 com autoria |
| Faixa de chamada | `.chamada` | Verde escuro, destaca a 5ª página (que senão só apareceria no menu) |
| Capa de página | `.pagina-capa` | Sobretítulo, h1 e resumo das páginas internas |
| Aviso honesto | `.aviso` | Borda amarela — marca “conteúdo em revisão / dado não confirmado” |
| Rodapé | `.rodape` | 4 colunas no desktop; referências reais com data de acesso |

## 6. Melhorias de design identificadas e adotadas

1. **Fraunces + Inter** no lugar de DM Serif Display + Inter (§3 acima).
2. **Tom verde derivado (`#4A7554`)** para links/texto secundário da marca —
   o `#5F8D68` da especificação não atinge 4.5:1 em corpo de texto.
3. **Ritmo de fundos alternados** entre seções (dark → light → dark), padrão
   recomendado para páginas longas.
4. **Tipografia fluida com `clamp()`** em vez de tamanhos fixos por
   breakpoint — menos regras, transição suave entre telas.
5. **Ilustração SVG autoral** no hero (licença zero, 7KB, nítida em qualquer
   tela). Direção de imagem final (fotografias reais, §6.5) fica para a
   Sessão 4, quando houver imagens com direito de uso.
6. **Menu progressivo**: sem JavaScript a navegação continua visível e
   utilizável; com JS vira painel recolhível com estados ARIA.
7. **Skip link, foco visível, `prefers-reduced-motion`, HTML semântico e
   estilos de impressão** — além do §6.7.
8. **Faixa escura “Aprenda fazendo”** antes do rodapé, para a atividade
   prática não depender apenas do menu (seção extra pequena, coerente com o
   conteúdo — nenhum dado inventado).
9. **Cards inteiros clicáveis** com seta animada (menos esforço de toque no
   celular).
10. **Aviso visual recorrente** (borda amarela) para sinalizar conteúdo não
    confirmado — reforça a regra editorial da especificação.
11. **Cabeçalho em verde escuro** (sugestão durante a revisão): ganha
    destaque sobre as seções claras, ancora a marca no topo e cumpre o §6.2
    da especificação. Contraste verificado: texto creme sobre `#285943`
    (~7:1) e links/foco em âmbar; o símbolo da marca foi invertido
    (quadrado creme + folha verde) para permanecer legível.

## 7. Acessibilidade aplicada (§6.7)

- HTML semântico: `header`, `nav`, `main`, `section`, `footer`, `aside`
- Skip link “Pular para o conteúdo” como primeiro focável
- `aria-current="page"` na navegação; `aria-expanded` no botão do menu
- Contraste AA verificado em todos os pares texto/fundo (seção 2)
- Ícones decorativos com `aria-hidden`; ilustração com `alt` descritivo
- Foco visível (contorno 3px; âmbar em fundos escuros)
- Numeración de listas via CSS (leitores de tela anunciam a ordem do `<ol>`)
- Respeito a `prefers-reduced-motion`

## 8. Verificações executadas (10/11/2026)

Viewport real de 390px (Playwright + Edge local), 768px e 1440px:

| Verificação | Resultado |
|---|---|
| Overflow horizontal em 390px (`scrollWidth` × `clientWidth`) | 390 = 390, nenhum elemento estourando ✓ |
| Menu móvel (abrir/fechar + `aria-expanded`) | funciona ✓ |
| Erros de console / exceções JS | nenhum ✓ |
| As 5 páginas + CSS/JS/SVG | HTTP 200 ✓ |
| Grades: 1 coluna (mobile) · 2 colunas (tablet) · 3–4 colunas (desktop) | conforme §6.6 ✓ |
| Screenshots de conferência | mobile 390, tablet 768, desktop 1440 ✓ |

## 9. Arquivos entregues

``` text
index.html                     ← protótipo completo da página inicial
hortas-em-pequenos-espacos.html
guia-de-plantas.html
solo-agua-compostagem.html
atividade-pratica.html
css/variables.css              ← tokens de design
css/main.css                   ← sistema de componentes
js/main.js                     ← menu, sombra do cabeçalho, ano do rodapé
images/hero-horta.svg          ← ilustração autoral
images/favicon.svg
```

**Próxima sessão (3):** estrutura e conteúdo das páginas informativas —
cards de espécies, blocos de solo/água/compostagem, com a pesquisa técnica
da Sessão 1.
