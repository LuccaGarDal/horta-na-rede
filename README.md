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

### GitHub Pages

1. Suba o projeto para um repositório no GitHub.
2. Em **Settings → Pages**, escolha *Deploy from a branch* → branch `main`,
   pasta `/ (root)`.
3. A URL sai em `https://<usuario>.github.io/<repositorio>/`.

Todos os caminhos do site são relativos, então funciona em subpasta sem
ajustes.

## Versionamento

```bash
git init
git add .
git commit -m "Sessões 1 e 2: planejamento, pesquisa e protótipo da home"
```

## Estado atual

- [x] **Sessão 1** — planejamento, pesquisa técnica e estrutura de conteúdo
      (`docs/01-planejamento.md`)
- [x] **Sessão 2** — identidade visual e protótipo da página inicial
      (`docs/02-identidade-visual.md`)
- [ ] Sessão 3 — estrutura e conteúdo das páginas informativas
- [ ] Sessão 4 — conteúdo completo, imagens e referências
- [ ] Sessão 5 — testes e publicação
- [ ] Sessões 6–8 — oficina, avaliação e relatório

As páginas internas estão navegáveis, com conteúdo sinalizado como “em
revisão” — nenhum dado de atividade ou referência não confirmada é exibido.

## Direitos autorais e fontes

- Ilustrações e ícones: originais, criados para este projeto.
- Conteúdo técnico: redação própria com base em fontes públicas consultadas
  em 10/11/2026 (Embrapa, Epagri, Funasa, ONU Brasil, Ipea) — lista completa
  em `docs/01-planejamento.md` e no rodapé do site.
