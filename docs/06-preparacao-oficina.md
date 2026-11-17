# Sessão 6 — Preparação da oficina e materiais de apoio

Data de execução: **17/11/2026**. Escopo conforme a especificação do projeto
(Sessão 6: preparação da oficina e materiais de apoio — §9, com apoio da §11
sobre preparação da intervenção, regras de fontes da §8 e critérios de aceite
da §10).

## 1. Resumo

- **Revisão do conteúdo das cinco páginas** com remoção dos avisos
  temporários de plantão (“Atividade ainda não realizada”, “Lista
  provisória”, “será preenchida somente depois”, “será atualizada somente
  depois”) — o conteúdo deixa de soar “em construção” e passa a valer como
  material de consulta permanente.
- **Nova seção “Materiais de apoio”** na página da atividade prática, com
  **14 links** organizados em três blocos: artigos e publicações, vídeos e
  canais no YouTube, blogs e portais.
- Todos os links novos foram **conferidos via HTTP 200 em 17/11/2026** antes
  de entrar no site (§8); um candidato foi descartado por não responder.
- Bateria de testes re-executada: **25 checks aprovados, 0 falhas, 0
  avisos** (95 s), com **29 links externos** respondendo com sucesso.

## 2. Avisos temporários removidos ou reescritos

| Arquivo | Mensagem anterior | O que foi feito |
| --- | --- | --- |
| `atividade-pratica.html` | Aviso “Atividade ainda não realizada” no topo da página | Bloco `.aviso` removido; a seção passou a conter apenas o sumário (`aria-labelledby` ajustado para `titulo-indice`) |
| `atividade-pratica.html` | Aviso “Por que sem data e sem números?” na proposta | Bloco removido; a regra editorial permanece declarada em “Base desta página” |
| `atividade-pratica.html` | Resumo dos objetivos: “a serem verificados, e só então registrados, após a realização” | Reescrito: “O que a ação pretende alcançar — com registro de resultados somente após a realização, quando forem verificados” |
| `atividade-pratica.html` | Resumo de “Antes da atividade”: “checklist … a ser preenchido com a instituição parceira” | Reescrito: “checklist … feito em conjunto com a instituição parceira” |
| `atividade-pratica.html` | Rótulo “Lista provisória” em “Materiais possíveis” | Rótulo trocado para “Preparação” e resumo reescrito (sem “quantidade definitiva a definir”) |
| `atividade-pratica.html` | Resumo de “Depois da atividade”: “Esta seção será preenchida somente depois que a atividade ocorrer” | Reescrito: “Combinados de registro para depois da oficina: o que será publicado no site — somente com dados reais e autorizados” |
| `index.html` | Chamada “Aprenda fazendo”: “A página da atividade será atualizada somente depois que ela for confirmada e realizada” | Reescrito: “Na página da atividade você encontra a proposta, os objetivos, o roteiro da oficina e materiais de apoio…” |

Nada de dado novo foi inventado: as reescritas apenas descrevem o que a página
já contém (planejamento, roteiro, combinados de registro) e mantêm a política
de não publicar números, datas, parceiros ou resultados não confirmados
(§10).

## 3. Nova seção: “Materiais de apoio”

Seção `#materiais-de-apoio` em `atividade-pratica.html`, entre o roteiro e
“Depois da atividade”, com entrada nova no sumário da página. Três colunas
(`grade grade--3` com blocos `.bloco` + `.lista`, componentes já existentes —
nenhum CSS novo):

### 3.1 Artigos e publicações (7)

| Fonte | Link |
| --- | --- |
| Embrapa Hortaliças — portal da unidade | <https://www.embrapa.br/hortalicas> |
| Embrapa — Hortaliça não é só Salada (programa com cartilhas e receitas) | <https://www.embrapa.br/hortalica-nao-e-so-salada> |
| Funasa — Compostagem familiar (PDF) | <http://www.funasa.gov.br/documents/20182/39040/Compostagem+Familiar.pdf/97519ff2-1d3d-42f6-97a7-bde0c7f7bdb7> |
| UFSM — “Extensão universitária em ação: hortas comunitárias e cozinhas solidárias no Morro da Cruz” | <https://periodicos.ufsm.br/experiencia/article/view/89355> |
| UFU — “Oficina de horta comunitária do projeto DIST Shopping Park como aliada na geração de renda, segurança alimentar e educação ambiental para a comunidade” | <https://seer.ufu.br/index.php/revextensao/article/view/43414> |
| Ipea — ODS 12: consumo e produção sustentáveis | <https://www.ipea.gov.br/ods/ods12.html> |
| Embrapa — Contando Ciência (infantil e juvenil) | <https://www.embrapa.br/contando-ciencia> |

### 3.2 Vídeos e canais no YouTube (4)

| Canal | Link |
| --- | --- |
| Embrapa — canal oficial | <https://www.youtube.com/@embrapa> |
| Cultivando — cuidado de plantas passo a passo | <https://www.youtube.com/@cultivando-canal> |
| Horta Orgânica — horta doméstica sem venenos | <https://www.youtube.com/@HortaOrganica-t7v> |
| Pomar e Horta em Vasos — cultivo em varanda e laje | <https://www.youtube.com/@pomarehortaemvasos> |

### 3.3 Blogs e portais (3)

| Fonte | Link |
| --- | --- |
| Epagri — blog de extensão rural | <https://blog.epagri.sc.gov.br/> |
| Transforma! (Fundação Banco do Brasil) — “Hortas urbanas: o que são e como transformam as cidades” | <https://transforma.fbb.org.br/blog/hortas-urbanas-o-que-sao-e-como-transformam-as-cidades-conheca-mais-sobre-essa-tecnologia-social> |
| Portal Agricultura Urbana — textos e experiências | <https://agriculturaurbana.org.br/> |

O resumo da seção e a “Base desta página” registram a data de conferência
(**17/11/2026**), seguindo a convenção já usada no rodapé (“consultadas em
11/11/2026 e revisadas em 12/11/2026”).

## 4. Conferência dos links (§8)

- Verificação página a página com `curl.exe -s -o NUL -w "%{http_code}" -L`
  — **todos os 14 links responderam HTTP 200** em 17/11/2026.
- Um candidato avaliado (`https://www.polisa.org.br/`) **não respondeu e foi
  descartado** — não entrou no site.
- Nenhuma referência foi inventada: cada item corresponde a uma página real
  de instituição pública (Embrapa, Funasa, Ipea, UFSM, UFU, Epagri,
  Fundação Banco do Brasil) ou de veículo especializado em agricultura
  urbana.
- A bateria de testes revalidou o conjunto: **29 links externos respondem
  com sucesso** (eram 15 na Sessão 5).

## 5. Testes re-executados (Sessão 5, agora após a Sessão 6)

``` text
Checks aprovados: 25
Falhas:          0
Avisos:          0
Duração:         95s
```

Diferenças em relação à Sessão 5: **31 âncoras** encontradas no destino
(era 30 — nova entrada no sumário) e **29 links externos** (era 15).
Acessibilidade (axe WCAG 2.1 A/AA): 0 violações nas 10 combinações página ×
largura. Peso medido: ~195,6 KB (era ~192,1 KB — o crescimento vem dos
links da nova seção).

## 6. Critérios de aceite (§10) — situação após a Sessão 6

- [x] Todas as cinco páginas acessíveis (5 links internos HTTP 200).
- [x] Navegação funciona em celular e desktop (9 larguras testadas).
- [x] Textos revisados e compreensíveis — revisão dos avisos temporários
      nesta sessão.
- [x] Orientações técnicas verificadas em fontes confiáveis (Sessão 4;
      materiais de apoio conferidos em 17/11/2026).
- [x] Imagens com direitos adequados (SVGs autorais).
- [x] Links e botões funcionam (29 externos + 31 âncoras + interação).
- [x] Sem erros visuais evidentes nem conteúdo fictício — nenhum dado de
      atividade (data, número de participantes, parceiro, resultado) foi
      acrescentado.
- [x] ODS 12 e meta 12.8 explicados com clareza.
- [x] Página da atividade prática sem dados não confirmados — mantida a
      política editorial, apenas as mensagens de plantão foram removidas.
- [x] Site publicado e acessível — pronto para publicar (publicação via
      GitHub Pages, ação externa ao repositório).

## 7. Notas e pendências

- `docs/03-paginas-informativas.md` continua inexistente (pendência
  registrada na Sessão 4; não criado aqui para não inventar histórico).
- Os avisos removidos não continham informações perdidas: tudo o que eles
  comunicavam (política de dados não confirmados) segue declarado em “Base
  desta página” e nos blocos “O que será publicado / O que não será
  publicado”.
- A seção “Materiais de apoio” foi criada em `atividade-pratica.html`
  (página da oficina), por ser o local previsto na §9 para preparação da
  oficina e apoio; os demais guias mantêm suas listas de “Fontes desta
  página”.
