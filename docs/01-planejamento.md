# Sessão 1 — Planejamento, pesquisa e estrutura de conteúdo

> Horta na Rede · Especificação §9 (Etapas 1 e 2) · Registro em 10/11/2026

## 1. Resumo do projeto

Site educativo estático **Horta na Rede**, com orientações introdutórias para
cultivo de hortaliças e temperos em casa, práticas sustentáveis (reaproveitamento,
compostagem, uso consciente da água) e apoio a uma atividade prática de extensão
universitária. Contribui com o **ODS 12 — Consumo e Produção Responsáveis**,
meta **12.8**.

- **Público:** iniciantes da comunidade, sem conhecimento prévio de jardinagem.
- **Linguagem:** português brasileiro simples, orientado à ação imediata.
- **Escopo v1:** sem backend, banco de dados, login, formulários ou coleta de
  dados pessoais (§2.2 da especificação).

## 2. Decisões técnicas (Sessão 1)

| Tema | Decisão | Justificativa |
|---|---|---|
| Stack | **HTML + CSS + JavaScript puro** | Alternativa mais simples da especificação (§3), escolhida por priorizar prazo, manutenção e familiaridade — sem etapa de build nem dependências |
| Estilo | **CSS próprio com variáveis** (sem framework) | Tokens de design documentados em `css/variables.css`; zero dependência externa |
| Páginas | **Um arquivo HTML por página** (site multipágina) | Navegação real por links, funciona em qualquer hospedagem estática e até abrindo o arquivo direto (`file://`); cabeçalho/rodapé repetidos no HTML — conteúdo visível sem JavaScript |
| Ícones | **SVG inline autoral** (traço, estilo uniforme) | Leve, sem biblioteca externa; estilo consistente com o visual natural do projeto |
| Imagens | **Ilustrações SVG originais** no protótipo | Sem risco de licença; direção de imagem final (fotografias reais) fica para depois da atividade, conforme §6.5 |
| JavaScript | **UMD leve em `js/main.js`** (menu móvel, ano do rodapé) | Só para comportamento; nada de conteúdo essencial depende de JS (progressivo) |
| Dependências | **Nenhuma** (sem npm, sem node_modules) | Diretriz §3: não introduzir bibliotecas pesadas |

## 3. Mapa do site e rotas

| # | Página | Arquivo | Objetivo principal |
|---|---|---|---|
| 1 | Início | `index.html` | Apresentar a iniciativa e encaminhar para os guias |
| 2 | Hortas em pequenos espaços | `hortas-em-pequenos-espacos.html` | Mostrar que é possível começar em espaço limitado |
| 3 | Guia de plantas | `guia-de-plantas.html` | Ajudar a escolher plantas adequadas para iniciantes |
| 4 | Solo, água e compostagem | `solo-agua-compostagem.html` | Explicar cuidados básicos e práticas sustentáveis |
| 5 | Atividade prática | `atividade-pratica.html` | Servir de apoio antes, durante e depois da oficina |

Menu principal: os cinco destinos acima (§5). Rodapé: navegação secundária +
referências + créditos.

## 4. Estrutura de conteúdo por página (base para as Sessões 3–6)

### 4.1 Início (protótipo da Sessão 2 — implementado)

1. Cabeçalho com marca (folha + nome) e navegação (com menu móvel).
2. Hero: título "Cultive possibilidades, mesmo em pequenos espaços.",
   texto de apoio, botão principal e secundário, ilustração.
3. Introdução: o que é uma horta doméstica; sem quintal nem experiência.
4. Atalhos para os guias (3 cards).
5. Benefícios e práticas sustentáveis (4 dicas).
6. Apresentação do projeto + ODS 12 / meta 12.8 (sem identificação
   acadêmica ainda não aprovada — §5.1).
7. Rodapé com referências reais e créditos.

### 4.2 Hortas em pequenos espaços

Avaliação de luz, ventilação e espaço · locais (parapeito seguro, varanda,
janela, área de serviço, prateleiras) · formatos (vasos, jardineiras, hortas
verticais, recipientes reutilizados com drenagem) · guia rápido em 5 passos ·
cuidados de segurança.

### 4.3 Guia de plantas

Introdução sobre escolha por luz/espaço/clima · cards individuais
(cebolinha, salsinha, manjericão, hortelã, alface, rúcula) com luz, rega
geral, recipiente e dica · filtros apenas se não complicarem a interface ·
**cuidado editorial:** nada de regras absolutas ("regar todo dia"); validar
tudo em fontes técnicas antes de publicar.

### 4.4 Solo, água e compostagem

- **Solo:** terra comum × substrato, drenagem, recipientes com furos.
- **Água:** verificar umidade antes de regar; regar direto no solo; ajustar
  ao clima/espécie/vaso; água de chuva só com armazenamento seguro.
- **Compostagem:** o que é; o que entra (cascas e restos vegetais crus,
  borra de café, casca de ovo, folhas secas); o que evitar (carne, peixe,
  gorduras, salgados/temperados, resíduos animais); matéria seca × matéria
  verde; composto pronto só quando estabilizado; **não** jogar resíduo fresco
  direto no vaso.

### 4.5 Atividade prática

Antes (proposta, objetivos, materiais, dados só após confirmação) · roteiro
sugestivo da oficina (7 itens) · materiais possíveis · depois (relato somente
após execução, fotos autorizadas, números reais). **Nada de dados inventados.**

## 5. Pesquisa técnica — fatos validados e usados como base

Todos os itens abaixo foram verificados em fontes listadas na seção 6 e serão
usados para redigir o conteúdo das páginas:

- **Luz:** local com sol em pelo menos um período do dia (cerca de 4 a 5
  horas) para as plantas realizarem a fotossíntese (Embrapa, livro
  *Hortas em Pequenos Espaços*).
- **Recipientes:** vasos, jardineiras, garrafas PET (cortadas, com furos de
  drenagem), canos de PVC, baldes — materiais preparados antes do plantio
  (Embrapa).
- **Espaçamento:** em hortas pequenas, cerca de **70% do espaçamento
  convencional** (Embrapa).
- **Semeadura:** semente até 1,5 cm de profundidade (ou sulcos de até 1 cm);
  mudas transplantadas com 3–4 folhas definitivas (Embrapa).
- **Rega:** falta de água prejudica o transporte de nutrientes; excesso causa
  apodrecimento de raízes — observar a necessidade de cada planta (Embrapa,
  folder 2020).
- **Pragas:** controle manual (retirada de lagartas, caracóis) e produtos
  naturais com cautela; horta doméstica não precisa de veneno (Embrapa).
- **Compostagem:** separação dos resíduos em pelo menos 3 frações (orgânicos,
  recicláveis secos, rejeitos); alternar camadas de matéria verde (nitrogênio)
  e matéria seca (carbono); evitar carne, peixe, gorduras e salgados;
  cítricos em grandes quantidades com cautela (Embrapa; Epagri; Funasa).
- **Composto pronto:** massa escura e uniforme, sem cheiro de resíduo e sem
  restos identificáveis; prazo típico de 45 a 60 dias, variando por
  condições (Epagri; Embrapa).
- **Chorume:** diluir na proporção de 1 litro para 20 litros de água; em
  vasos, cerca de 100 ml da solução a cada 10 dias (Embrapa).
- **ODS 12.8 (ONU):** "Até 2030, garantir que as pessoas, em todos os
  lugares, tenham informação relevante e conscientização para o
  desenvolvimento sustentável e estilos de vida em harmonia com a natureza."
- **Brasil:** a meta 12.8 nacional cita a educação ambiental e o ProNEA —
  Programa Nacional de Educação Ambiental (Ipea).

> **Regra editorial:** nada de números, datas, instituição parceira,
> depoimentos ou referências inventados. Conteúdo técnico só é publicado
> após conferência na fonte original (link e data de acesso no rodapé).

## 6. Fontes consultadas nesta sessão

Data de acesso: **10/11/2026**. Conferir novamente antes da publicação final.

1. **Embrapa Hortaliças** — **Horta em pequenos espaços** (folder).
   https://www.embrapa.br/busca-de-publicacoes/-/publicacao/750396/horta-em-pequenos-espacos
2. **Embrapa Hortaliças** — **Hortas em Pequenos Espaços — Guia do
   Participante** (curso autoinstrucional).
   https://www.embrapa.br/docs-age/age_407100_ARQ_DISPONIBILIZADO_DOCUMENTACAO_Horta%20em%20Pequenos%20Espa%C3%A7os_Guia%20do%20Participante.pdf
3. **Embrapa Hortaliças** — **Hortas em Pequenos Espaços** (livro, 2017).
   https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/927690/1/HORTA-EM-PEQUENOS-ESPACOS-4-IMP-2017.pdf
4. **Embrapa Hortaliças** — **Compostagem** (seção do portal).
   https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/secoes/compostagem
5. **Embrapa** — **Como montar uma composteira caseira** (2014).
   http://infoteca.cnptia.embrapa.br/infoteca/handle/doc/1033373
6. **Embrapa** — **Compostagem caseira de lixo orgânico doméstico**.
   https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1022380/1/Compostagemcaseiradelixoorganicodomestico.pdf
7. **Epagri (SC)** — **Como fazer uma composteira doméstica: passo a passo**
   (2025).
   https://blog.epagri.sc.gov.br/como-fazer-uma-composteira-domestica-epagri-ensina-o-passo-a-passo/
   *(link corrigido em 12/11/2026: a URL original em
   www.epagri.sc.gov.br/index.php/... retornava 404; ver `docs/04`)*
8. **Funasa** — **Compostagem familiar** (cartilha).
   http://www.funasa.gov.br/documents/20182/39040/Compostagem+Familiar.pdf
9. **Nações Unidas no Brasil** — **ODS 12: Consumo e produção responsáveis**.
   https://brasil.un.org/pt-br/sdgs/12
10. **Ipea** — **ODS 12 / Meta 12.8** (metas adaptadas ao Brasil).
    https://www.ipea.gov.br/ods/ods12.html
11. **Embrapa** — **Horta doméstica** (portal Contando Ciência).
    https://www.embrapa.br/contando-ciencia/cultivos/-/asset_publisher/SQBdWkKUgS0N/content/horta-domestica/1355746

## 7. Estrutura de arquivos (a ser criada na Sessão 2)

``` text
horta-na-rede/
├── docs/
│   ├── 01-planejamento.md        ← este arquivo
│   └── 02-identidade-visual.md   ← Sessão 2
├── images/
│   ├── favicon.svg
│   └── hero-horta.svg            ← ilustração autoral do hero
├── css/
│   ├── variables.css             ← tokens de design
│   └── main.css                  ← base, componentes, acessibilidade
├── js/
│   └── main.js                   ← menu móvel e detalhes de comportamento
├── index.html                    ← Início (protótipo completo)
├── hortas-em-pequenos-espacos.html
├── guia-de-plantas.html
├── solo-agua-compostagem.html
├── atividade-pratica.html
└── README.md
```

Observação: cabeçalho e rodapé são repetidos em cada arquivo HTML (marcação
pequena e sem dependência de JavaScript), mantendo o site funcional mesmo
com JS desativado.

## 8. Roteiro das próximas sessões

| Sessão | Entrega |
|---|---|
| **2 (esta)** | Identidade visual (tokens, tipografia, componentes) + protótipo da **página inicial** |
| 3 | Estrutura, navegação e páginas informativas |
| 4 | Conteúdo completo, imagens e referências |
| 5 | Testes (links, responsividade, acessibilidade) e publicação |
| 6 | Preparação da oficina e materiais de apoio |
| 7 | Realização da atividade (se autorizada) |
| 8 | Avaliação, evidências e relatório |
