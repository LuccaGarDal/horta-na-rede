# Sessão 4 — Revisão de conteúdo, imagens e referências

Data de execução: **12/11/2026**. Escopo conforme a especificação do projeto
(Sessão 4: revisão do conteúdo, das imagens e das referências — §6.5, §8, §10
e §15).

## 1. Resumo

- Revisão editorial dos textos das cinco páginas (precisão, atribuição de
  fonte e datas de conferência).
- Conferência de **todos** os links externos e das alegações técnicas
  exibidas, direto na fonte (status HTTP + extração de texto dos PDFs).
- Criação de **21 ilustrações SVG originais** para as cinco páginas, no
  estilo da arte de capa já existente — nenhuma imagem de terceiros, nenhum
  gerador de imagem (§10).
- Conferência arte a arte dos textos alternativos e dos `aria-label` dos SVG,
  com correção das divergências encontradas.
- Verificação automatizada em 390, 768 e 1440 px: imagens, overflow
  horizontal e erros de JS.

## 2. Revisão editorial

| Arquivo | Mudança |
| --- | --- |
| `hortas-em-pequenos-espacos.html` | Luz: “cerca de 5 horas, **segundo a Embrapa**” — atribuição explícita à fonte. |
| `guia-de-plantas.html` | Profundidade de semeadura de salsinha e coentro corrigida para **0,5–1 cm**, conforme a Embrapa. |
| `hortas-em-pequenos-espacos.html`, `solo-agua-compostagem.html` | Aviso de topo reescrito: “Conteúdo revisado e fontes conferidas”, com consulta em 11/11/2026 e conferência um a um em 12/11/2026. |
| `guia-de-plantas.html` | Aviso de orientação com a mesma datação (revisado em 12/11/2026, links conferidos). |
| `solo-agua-compostagem.html` | Nova fonte nas “Fontes desta página”: Embrapa, *Como montar uma composteira caseira* (folder), acesso em 12/11/2026. |
| `atividade-pratica.html` | Novo bloco **“Base desta página”** (`#fontes`) com entrada no sumário, apontando para as fontes conferidas. |
| as 5 páginas | Crédito do rodapé: “Fontes técnicas consultadas em 11/11/2026 e revisadas em 12/11/2026”. |

Nenhum número, data, instituição, depoimento ou fonte foi inventado (§8, §10,
§15): tudo que aparece na página está rastreável até a lista da seção 4.

> **Nota de entrega:** na preparação para a entrega do sistema, as mensagens
> temporárias de revisão foram removidas das cinco páginas — avisos de topo com
> datação (“Conteúdo revisado e fontes conferidas”), frases com datas de conferência
> e o crédito datado do rodapé. As listas de “Fontes desta página” foram mantidas,
> com a data de acesso padrão de citação bibliográfica. O destaque do `index.html`
> foi reescrito como “Baseado em fontes públicas”.

## 3. Correção de link quebrado (Epagri)

- **Original:** `https://www.epagri.sc.gov.br/index.php/2025/01/21/como-fazer-uma-composteira-domestica-epagri-ensina-o-passo-a-passo/`
  → retornava **404**.
- **Substituído por:** `https://blog.epagri.sc.gov.br/como-fazer-uma-composteira-domestica-epagri-ensina-o-passo-a-passo/`
  → **200** em 12/11/2026 (mesmo título e mesmo conteúdo da Epagri SC).
- O link antigo aparecia no rodapé de `solo-agua-compostagem.html`, nas fontes
  da página e em `docs/01-planejamento.md` — todos corrigidos; `docs/01`
  recebeu nota da correção para preservar o registro histórico.

## 4. Conferência das referências (12/11/2026)

### 4.1 Links externos — todos testados, todos 200

Excluídos os links de carregamento das fontes Google Fonts. Os 15 links
únicos de conteúdo das cinco páginas retornaram **HTTP 200**:

| # | Fonte | Uso no site |
| --- | --- | --- |
| 1 | Embrapa — *Plantas condimentares: cultivo e utilização* (DOC 13004) | Guia de plantas, rodapés |
| 2 | Embrapa — *Manjericão* (Documento 11004) | Guia de plantas |
| 3 | Embrapa — *Hortelã* (Folder 90) | Guia de plantas |
| 4 | Embrapa — *Recomendações técnicas para o cultivo de hortaliças em agricultura familiar* (CT 47) | Guia de plantas |
| 5 | Embrapa — *Produção de mudas de hortaliças* | Guia de plantas |
| 6 | Embrapa — *Horta em pequenos espaços* (folder, publicação 927690) | Rodapés (5 páginas) |
| 7 | Embrapa — *Compostagem caseira de lixo orgânico doméstico* | Solo, água e compostagem |
| 8 | Epagri SC — *Como fazer uma composteira doméstica* (blog) | Solo, água e compostagem · rodapés *(link corrigido, seção 3)* |
| 9 | Nações Unidas no Brasil — ODS 12 | Início, rodapés |
| 10 | Embrapa — *Horta em pequenos espaços* (livro, 2017) | Hortas em pequenos espaços |
| 11 | Embrapa — *Horta em pequenos espaços* (folder, publicação 750396) | Hortas, solo |
| 12 | Embrapa — *Horta doméstica* (portal Contando Ciência) | Hortas em pequenos espaços |
| 13 | Embrapa — *Como montar uma composteira caseira* (folder) | Solo, água e compostagem *(fonte acrescentada nesta sessão)* |
| 14 | Ministério das Cidades / MMA — *Compostagem doméstica, comunitária e institucional* | Solo, água e compostagem |
| 15 | Embrapa Hortaliças — *Compostagem* (seção do portal) | Solo, água e compostagem |

Fontes que constam apenas do registro de pesquisa (`docs/01`): Funasa,
*Compostagem familiar*; Ipea, ODS 12 / meta 12.8 — não são linkadas no site.

### 4.2 Alegações técnicas conferidas na fonte

Cada alegação numérica exibida no site foi localizada no texto original
(PDF extraído com `pypdf`) antes de ser mantida:

| Alegação no site | Página | Fonte conferida |
| --- | --- | --- |
| cerca de **5 horas** de sol por dia | Hortas | Embrapa — *Horta em pequenos espaços* |
| espaçamento de cerca de **70%** do convencional | Hortas | Embrapa — *Horta em pequenos espaços* |
| semear salsinha e coentro a **0,5–1 cm** de profundidade | Guia | Embrapa — *Plantas condimentares* |
| cobrir a semente de manjericão com cerca de **0,5 cm** | Guia | Embrapa — *Manjericão* |
| alface: **25 × 25 cm** entre plantas | Guia | Embrapa — *Recomendações técnicas* (CT 47) |
| plantio em vasos pode ser feito durante **todo o ano** | Guia | Embrapa — *Horta em pequenos espaços* |
| compostagem caseira leva de **9 a 16 semanas** | Solo, água e compostagem | Embrapa — *Compostagem caseira* |
| chorume diluído na proporção **1 litro : 20 litros** de água | Solo, água e compostagem | Embrapa — *Compostagem caseira* |
| MMA orienta **2 partes de matéria seca : 1 parte de resíduo úmido** | Solo, água e compostagem | MMA — *Compostagem doméstica, comunitária e institucional* |

## 5. Ilustrações autorais

### 5.1 Padrões adotados

- SVG inline no estilo da arte já existente (`hero-horta.svg`, Sessão 2):
  paleta `#285943 / #4A7554 / #5F8D68 / #C97B5A / #B96C4C / #C9A87A /
  #B8966A / #E8C66A / #DCE5D6` sobre fundo `#EEF3EA`/`#F2F6EF`.
- Cada SVG declarado como imagem acessível: `role="img"` + `aria-label` na raiz,
  e o `alt` do `<img>` correspondente descreve **o que a arte mostra**.
- Símbolos de folha reutilizados por `<symbol>`/`<use>`; sombra de apoio em
  elipse `#26332B` com opacidade 0,08.
- Componentes CSS em `css/main.css` (bloco “12e. Imagens e ilustrações”):
  `.card__ilustracao`, `.planta__ilustracao`, `.pagina-capa__imagem`,
  `.secao__ilustracao`, `.introducao__imagem`, `.chamada__ilustracao` +
  cabeçalho `.secao__cabecalho--ilustrado`, com regras responsivas.

### 5.2 Inventário — 21 novas ilustrações

| Página | Ilustrações (arquivo em `images/`) | Componente |
| --- | --- | --- |
| `index.html` | `intro-horta.svg` | `.introducao__imagem` |
| | `card-espacos.svg`, `card-plantas.svg`, `card-praticas.svg` | `.card__ilustracao` |
| | `chamada-oficina.svg` | `.chamada__ilustracao` |
| `hortas-em-pequenos-espacos.html` | `capa-espacos.svg` | `.pagina-capa__imagem` |
| | `avaliar-espaco.svg`, `formatos-cultivo.svg` | `.secao__ilustracao` |
| `guia-de-plantas.html` | `capa-plantas.svg` | `.pagina-capa__imagem` |
| | `planta-cebolinha.svg`, `planta-salsinha.svg`, `planta-manjericao.svg`, `planta-hortela.svg`, `planta-alface.svg`, `planta-rucula.svg` | `.planta__ilustracao` |
| `solo-agua-compostagem.html` | `capa-solo-agua.svg` | `.pagina-capa__imagem` |
| | `bloco-solo.svg`, `bloco-agua.svg`, `bloco-compostagem.svg` | `.secao__ilustracao` |
| `atividade-pratica.html` | `capa-oficina.svg` | `.pagina-capa__imagem` |
| | `materiais-oficina.svg` | `.secao__ilustracao` |

Somam-se a elas `hero-horta.svg` e `favicon.svg`, da Sessão 2. Os ícones
antigos dos cards da home foram removidos — a função visual passou a ser das
ilustrações.

### 5.3 Conferência arte a arte dos textos acessíveis

Folha de contato com as 22 ilustrações ampliadas, comparadas uma a uma com o
`alt`/`aria-label`. Divergências encontradas e corrigidas:

1. `materiais-oficina.svg` — caderno e lápis flutuavam acima da mesa;
   redesenhados apoiados na bancada (o texto já os descrevia).
2. `planta-alface.svg` — a roseta central lembrava um besouro (elipse escura
   com traços radiais); redesenhada como folhas sobrepostas e onduladas.
3. `capa-plantas.svg` — a arte tem **cinco** vasos (cebolinha, salsinha,
   manjericão, hortelã e alface), mas `aria-label` e `alt` diziam “seis” e
   citavam rúcula; texto corrigido.
4. `avaliar-espaco.svg` — a arte mostra raios de sol pontilhados entrando
   pela janela, mas o `aria-label` falava em “setas indicando horas de sol`;
   texto corrigido (o `alt` do HTML já estava correto).

## 6. Verificações automatizadas (12/11/2026)

Executadas com Playwright + Edge headless contra servidor local, nas larguras
**390, 768 e 1440 px**:

- nenhuma imagem quebrada (todas carregam e respeitam `width`/`height`);
- nenhum overflow horizontal;
- nenhum erro de JavaScript no console;
- folha de contato das 22 ilustrações revisada visualmente.

Resultado: **sem problemas nas três larguras.**

## 7. Notas e pendências

- `README.md` aponta para `docs/03-paginas-informativas.md`, que **não existe**
  no repositório (o registro da Sessão 3 não foi gravado). Não foi criado
  aqui para não inventar histórico — fica para o responsável decidir.
- Todas as mudanças desta sessão estão **sem commit** no momento desta
  gravação (o repositório tem commits até a Sessão 3).
