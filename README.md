# Horta na Rede

**Educação ambiental e incentivo ao cultivo de hortas domésticas
sustentáveis.** — Projeto de extensão universitária (Análise e Desenvolvimento
de Sistemas) · ODS 12, meta 12.8.

Site educativo **estático**, escrito em HTML, CSS e JavaScript puro — sem
etapa de build, sem dependências e sem backend.

## Estrutura

``` text
horta-na-rede/
├── index.html                    # Início (protótipo completo)
├── hortas-em-pequenos-espacos.html
├── guia-de-plantas.html
├── solo-agua-compostagem.html
├── atividade-pratica.html
├── css/
│   ├── variables.css             # tokens de design (cores, tipografia, espaços)
│   └── main.css                  # sistema de componentes e responsivo
├── js/main.js                    # menu móvel, cabeçalho, ano do rodapé
├── images/                       # ilustrações e favicon (SVG autorais)
├── docs/                         # registro das sessões de trabalho
│   ├── 01-planejamento.md
│   ├── 02-identidade-visual.md
│   ├── 03-paginas-informativas.md
│   ├── 04-revisao-imagens-referencias.md
│   ├── 05-testes-publicacao.md
│   └── 06-preparacao-oficina.md
├── testes/                       # bateria de testes (não faz parte do site)
│   ├── verificar.js              # Playwright + axe-core (WCAG A/AA)
│   └── evidencias/               # screenshots e relatórios (gitignored)
├── .github/workflows/pages.yml   # publicação automática no GitHub Pages
└── README.md
```

## Como executar localmente

Não há instalação nem build. Basta abrir `index.html` no navegador — tudo
funciona via `file://`.

Para testar com servidor local (recomendado, evita diferenças de permissão de
arquivo):

```bash
# opção 1 — Python
python -m http.server 8080

# opção 2 — Node (sem instalar nada)
npx serve . -l 8080
```

Depois acesse <http://localhost:8080>.

> As fontes Fraunces e Inter são carregadas do Google Fonts; sem internet o
> site cai para Georgia/system-ui, mantendo o layout.

## Como testar (Sessão 5)

A bateria de testes usa Playwright com o Microsoft Edge do sistema (sem
download de navegador) e axe-core para acessibilidade:

```bash
cd testes
npm install        # uma única vez
npm testar         # roda todos os blocos (~1–2 min)
```

O que é verificado: layout em 9 larguras (320–1920 px) nas 5 páginas,
menu móvel e teclado (Esc, Tab, skip link), alvos de toque ≥ 24 px,
funcionamento sem JavaScript, filtros, links internos/âncoras/externos,
acessibilidade (axe WCAG A/AA), abertura via `file://` e peso da página.
Evidências (screenshots e `relatorio.json`) ficam em `testes/evidencias/`
— pastas de evidência não são versionadas.

## Como publicar (gratuito)

O site é só arquivos estáticos — qualquer hospedagem funciona.

### Netlify (mais rápido)

1. Acesse <https://app.netlify.com> (conta gratuita).
2. Arraste a pasta do projeto para a área “Deploys”.
3. Pronto: o Netlify entrega uma URL pública e permite domínio próprio depois.

### Vercel

1. Acesse <https://vercel.com> e importe o repositório do GitHub.
2. Em *Framework Preset*, escolha “Other”. Sem build command, sem output dir.
3. Deploy.

### GitHub Pages (automático)

1. Suba o projeto para um repositório no GitHub.
2. Em **Settings → Pages**, escolha *GitHub Actions* como fonte.
3. A cada push na branch `main`, o workflow `.github/workflows/pages.yml`
   publica o site automaticamente (não há build — apenas upload dos arquivos).
4. A URL sai em `https://<usuario>.github.io/<repositorio>/`.

Alternativa manual: *Deploy from a branch* → branch `main`, pasta `/ (root)`.

Todos os caminhos do site são relativos, então funciona em subpasta sem
ajustes.

## Versionamento

```bash
git init
git add .
git commit -m "Sessões 1 e 2: planejamento, pesquisa e protótipo da home"
git commit -am "Sessão 3: navegação e conteúdo das páginas informativas"
git commit -am "Sessão 4: revisão editorial, ilustrações SVG e conferência de referências"
git commit -am "Sessão 5: testes em celular e computador, aprimoramento da home e publicação"
git commit -am "Sessão 6: preparação da oficina, materiais de apoio e remoção de avisos temporários"
```

## Estado atual

- [x] **Sessão 1** — planejamento, pesquisa técnica e estrutura de conteúdo
      (`docs/01-planejamento.md`)
- [x] **Sessão 2** — identidade visual e protótipo da página inicial
      (`docs/02-identidade-visual.md`)
- [x] **Sessão 3** — navegação e páginas informativas com conteúdo
      referenciado (`docs/03-paginas-informativas.md`)
- [x] Sessão 4 — revisão editorial, ilustrações SVG autorais e conferência
      de referências (`docs/04-revisao-imagens-referencias.md`)
- [x] Sessão 5 — testes em celular e computador, aprimoramento da home e
      publicação (`docs/05-testes-publicacao.md`)
- [x] Sessão 6 — preparação da oficina, remoção de avisos temporários e
      materiais de apoio (`docs/06-preparacao-oficina.md`)
- [ ] Sessões 7–8 — oficina, avaliação e relatório

As quatro páginas internas estão navegáveis e com conteúdo: trilha de
navegação, sumário por âncoras, navegação entre guias e “Fontes desta
página”. Na Sessão 4 o texto passou por revisão editorial, os 15 links
externos foram testados (todos HTTP 200 em 12/11/2026) e as cinco páginas
ganharam 21 ilustrações SVG originais — nada de dado de atividade ou
referência não confirmada é exibido.

Na Sessão 5 a página inicial ganhou faixa de destaques, banner do guia
rápido, textura de fundo e marca-texto amarelo (4 SVGs novos), e o site
passou por bateria de testes em 9 larguras de 320 a 1920 px com Playwright
e axe-core — ver `docs/05-testes-publicacao.md`.

Na Sessão 6 os avisos temporários (“atividade ainda não realizada”, “lista
provisória”, “será preenchida depois”) foram removidos ou reescritos sem
inventar dados, e a página da atividade prática ganhou a seção “Materiais de
apoio” com 14 links externos (artigos, publicações, canais no YouTube e
blogs) conferidos via HTTP 200 em 17/11/2026 — ver
`docs/06-preparacao-oficina.md`.

## Direitos autorais e fontes

- Ilustrações e ícones: originais, criados para este projeto (21 novas na
  Sessão 4 e 4 novas na Sessão 5 — padrões de folhas, cena de benefícios e
  banner de plantio; inventário em `docs/04-revisao-imagens-referencias.md`
  e `docs/05-testes-publicacao.md`).
- Conteúdo técnico: redação própria com base em fontes públicas consultadas
  em 11/11/2026 e revisadas em 12/11/2026 (Embrapa, Epagri, MMA, Funasa, ONU
  Brasil, Ipea) — lista completa em `docs/01-planejamento.md`,
  `docs/04-revisao-imagens-referencias.md` e no rodapé do site.
