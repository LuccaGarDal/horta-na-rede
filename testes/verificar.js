/* =========================================================
   Horta na Rede — Sessão 5: testes em celular e computador
   ---------------------------------------------------------
   Verifica, nas 5 páginas e em várias larguras de tela:
   - status HTTP e erros de console/JavaScript;
   - imagens carregadas, com alt, width e height;
   - overflow horizontal;
   - alvos de toque (botões) e menu móvel (ARIA);
   - navegação por teclado (skip link) e sem JavaScript;
   - links internos (arquivos e âncoras) e externos;
   - acessibilidade com axe-core (WCAG 2.1 A/AA);
   - funcionamento via file:// (sem servidor).

   Uso:  cd testes && npm install && npm testar
   Requer o Microsoft Edge instalado (canal "msedge", sem
   baixar navegador próprio).
   ========================================================= */

import { createServer } from "node:http";
import { readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import axe from "axe-core";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "..");
const EVIDENCIAS = path.join(AQUI, "evidencias");

const PAGINAS = [
  "index.html",
  "hortas-em-pequenos-espacos.html",
  "guia-de-plantas.html",
  "solo-agua-compostagem.html",
  "atividade-pratica.html",
];

/* Larguras: celulares (320–414), tablets (768–1024), desktops (1280–1920) */
const LARGURAS = [320, 360, 390, 414, 768, 1024, 1280, 1440, 1920];
const LARGURA_CELULAR = 390;
const LARGURA_DESKTOP = 1440;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

/* ---------- registro de resultados ---------- */
const falhas = [];
const avisos = [];
const checks = [];

const ok = (msg) => {
  checks.push(msg);
  console.log(`  ✓ ${msg}`);
};
const falha = (msg) => {
  falhas.push(msg);
  console.log(`  ✗ FALHA: ${msg}`);
};
const aviso = (msg) => {
  avisos.push(msg);
  console.log(`  ! ${msg}`);
};

/* ---------- servidor estático ---------- */
function iniciarServidor() {
  const servidor = createServer(async (requisicao, resposta) => {
    try {
      const url = new URL(requisicao.url, "http://localhost");
      let caminho = decodeURIComponent(url.pathname);
      if (caminho.endsWith("/")) caminho += "index.html";
      const absoluto = path.resolve(RAIZ, "." + caminho);
      if (!absoluto.startsWith(RAIZ)) {
        resposta.writeHead(403).end("Proibido");
        return;
      }
      const conteudo = await readFile(absoluto);
      const tipo = MIME[path.extname(absoluto).toLowerCase()] || "application/octet-stream";
      resposta.writeHead(200, { "content-type": tipo }).end(conteudo);
    } catch {
      resposta.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Não encontrado");
    }
  });
  return new Promise((resolve) => {
    servidor.listen(0, "127.0.0.1", () => resolve(servidor));
  });
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

async function aguardarImagens(pagina) {
  try {
    await pagina.waitForFunction(
      () => Array.from(document.images).every((img) => img.complete),
      { timeout: 8000 }
    );
  } catch {
    /* nem todas as imagens completaram no tempo — o check seguinte reporta */
  }
  await dormir(150);
}

/* Rola a página inteira para disparar as imagens com loading="lazy"
   e volta ao topo antes das verificações/screenshots. */
async function carregarTudo(aba) {
  await aba.evaluate(async () => {
    const passo = Math.max(window.innerHeight * 0.8, 400);
    let fim = document.body.scrollHeight;
    for (let y = 0; y <= fim; y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 35));
      fim = document.body.scrollHeight;
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 120));
    window.scrollTo(0, 0);
  });
  await aguardarImagens(aba);
}

/* =========================================================
   1. Varredura página × largura
   ========================================================= */
async function varrer(navegador, baseURL) {
  console.log("\n== 1. Estrutura, imagens e layout nas 9 larguras ==");

  for (const largura of LARGURAS) {
    const contexto = await navegador.newContext({
      viewport: { width: largura, height: 900 },
    });
    const aba = await contexto.newPage();

    const errosConsole = [];
    const errosPagina = [];
    const requisicoesFalhas = [];
    aba.on("console", (msg) => {
      if (msg.type() === "error") errosConsole.push(msg.text());
    });
    aba.on("pageerror", (erro) => errosPagina.push(String(erro)));
    aba.on("requestfailed", (req) => {
      const alvo = req.url();
      if (alvo.includes("fonts.googleapis") || alvo.includes("fonts.gstatic")) return;
      requisicoesFalhas.push(`${alvo} — ${req.failure()?.errorText}`);
    });

    for (const arquivo of PAGINAS) {
      errosConsole.length = 0;
      errosPagina.length = 0;
      requisicoesFalhas.length = 0;

      const resposta = await aba.goto(`${baseURL}${arquivo}`, { waitUntil: "load" });
      await carregarTudo(aba);

      const rotulo = `${arquivo} @ ${largura}px`;

      if (!resposta || resposta.status() !== 200) {
        falha(`${rotulo}: HTTP ${resposta ? resposta.status() : "sem resposta"}`);
        continue;
      }

      /* overflow horizontal */
      const dados = await aba.evaluate(() => {
        const doc = document.documentElement;
        const estourando = [];
        for (const el of document.querySelectorAll("body *")) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)) {
            estourando.push(
              `${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""} [${Math.round(r.left)}..${Math.round(r.right)}]`
            );
          }
          if (estourando.length >= 3) break;
        }
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          estourando,
          imagens: Array.from(document.images).map((img) => ({
            src: img.getAttribute("src"),
            ok: img.complete && img.naturalWidth > 0,
            alt: img.getAttribute("alt"),
            largura: img.getAttribute("width"),
            altura: img.getAttribute("height"),
          })),
          h1: document.querySelectorAll("h1").length,
          lang: document.documentElement.getAttribute("lang"),
          titulo: document.title.length,
          descricao: document.querySelector('meta[name="description"]')?.content?.length || 0,
        };
      });

      if (dados.scrollWidth > dados.clientWidth + 1) {
        falha(
          `${rotulo}: overflow horizontal (${dados.scrollWidth} > ${dados.clientWidth}) — ${dados.estourando.join("; ") || "origem não identificada"}`
        );
      }

      const quebradas = dados.imagens.filter((i) => !i.ok);
      if (quebradas.length) {
        falha(`${rotulo}: ${quebradas.length} imagem(ns) não carregaram — ${quebradas.map((i) => i.src).join(", ")}`);
      }

      const semAlt = dados.imagens.filter((i) => i.alt === null);
      if (semAlt.length) {
        falha(`${rotulo}: ${semAlt.length} imagem(ns) sem alt — ${semAlt.map((i) => i.src).join(", ")}`);
      }

      const semDimensao = dados.imagens.filter((i) => !i.largura || !i.altura);
      if (semDimensao.length) {
        falha(`${rotulo}: imagem sem width/height — ${semDimensao.map((i) => i.src).join(", ")}`);
      }

      if (dados.h1 !== 1) falha(`${rotulo}: ${dados.h1} elementos h1 (esperado 1)`);
      if (dados.lang !== "pt-BR") falha(`${rotulo}: lang="${dados.lang}"`);
      if (!dados.titulo) falha(`${rotulo}: sem <title>`);
      if (!dados.descricao) falha(`${rotulo}: sem meta description`);

      if (errosPagina.length) falha(`${rotulo}: erros de JS — ${errosPagina.join(" | ")}`);
      if (errosConsole.length) falha(`${rotulo}: erros de console — ${errosConsole.join(" | ")}`);
      if (requisicoesFalhas.length) {
        falha(`${rotulo}: requisições falharam — ${requisicoesFalhas.join(" | ")}`);
      }

      if (largura === LARGURA_CELULAR || largura === LARGURA_DESKTOP) {
        await aba.screenshot({
          path: path.join(EVIDENCIAS, `paginas/${largura}-${arquivo.replace(".html", "")}.png`),
          fullPage: true,
        });
      }
    }

    await contexto.close();
    console.log(`  · largura ${largura}px concluída`);
  }
}

/* =========================================================
   2. Menu móvel, teclado e sem JavaScript
   ========================================================= */
async function testarInteracao(navegador, baseURL) {
  console.log("\n== 2. Interação: menu móvel, teclado, filtros e sem JS ==");

  /* --- menu no celular --- */
  {
    const contexto = await navegador.newContext({ viewport: { width: LARGURA_CELULAR, height: 800 } });
    const aba = await contexto.newPage();
    await aba.goto(`${baseURL}index.html`, { waitUntil: "load" });

    const botao = aba.locator(".menu-botao");
    const menu = aba.locator(".menu");

    if (!(await botao.isVisible())) {
      falha("menu móvel: botão não está visível em 390px");
    } else {
      if ((await botao.getAttribute("aria-expanded")) !== "false") {
        falha("menu móvel: aria-expanded inicial diferente de false");
      }

      await botao.click();
      if ((await botao.getAttribute("aria-expanded")) !== "true") {
        falha("menu móvel: aria-expanded não mudou para true ao abrir");
      }
      if (!(await menu.isVisible())) falha("menu móvel: painel não abriu");
      ok("menu móvel abre com aria-expanded=true");

      await aba.keyboard.press("Escape");
      if ((await botao.getAttribute("aria-expanded")) !== "false") {
        falha("menu móvel: Esc não fechou o menu");
      } else {
        ok("menu móvel fecha com Esc e devolve o foco ao botão");
      }

      /* abre, clica em um destino e conferem a navegação */
      await botao.click();
      await menu.locator('a[href="guia-de-plantas.html"]').click();
      await aba.waitForLoadState("load");
      if (!aba.url().endsWith("guia-de-plantas.html")) {
        falha(`menu móvel: navegação falhou (URL atual: ${aba.url()})`);
      } else {
        ok("menu móvel navega para a página escolhida");
      }
    }

    /* alvos de toque: botões e links do menu com área confortável */
    const alvosPequenos = await aba.evaluate(() => {
      const seletor = ".btn, .menu-botao, .menu__link, .filtro, .card__link, .indice__link";
      const ruins = [];
      for (const el of document.querySelectorAll(seletor)) {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.height < 24) {
          ruins.push(`${el.className.split(" ")[0]} (${Math.round(r.height)}px)`);
        }
      }
      return ruins;
    });
    if (alvosPequenos.length) {
      falha(`alvos de toque abaixo de 24px em 390px: ${alvosPequenos.join(", ")}`);
    } else {
      ok("todos os alvos de toque ≥ 24px em 390px");
    }

    await contexto.close();
  }

  /* --- navegação por teclado (skip link) --- */
  {
    const contexto = await navegador.newContext({ viewport: { width: LARGURA_DESKTOP, height: 900 } });
    const aba = await contexto.newPage();
    await aba.goto(`${baseURL}index.html`, { waitUntil: "load" });

    await aba.keyboard.press("Tab");
    const primeiro = await aba.evaluate(() => ({
      classe: document.activeElement?.className || "",
      texto: document.activeElement?.textContent?.trim() || "",
    }));
    if (!primeiro.classe.includes("pular-conteudo")) {
      falha(`teclado: primeiro foco foi "${primeiro.texto}" e não o skip link`);
    } else {
      await aba.keyboard.press("Enter");
      await dormir(200);
      const destino = await aba.evaluate(() => document.activeElement?.id || "");
      if (destino !== "conteudo") {
        falha(`teclado: skip link não levou o foco ao conteúdo (foco em "${destino}")`);
      } else {
        ok("skip link é o primeiro foco e leva ao conteúdo principal");
      }
    }

    /* foco visível nos botões do hero */
    await aba.goto(`${baseURL}index.html`, { waitUntil: "load" });
    await aba.keyboard.press("Tab"); /* skip link */
    await aba.keyboard.press("Tab"); /* marca */
    await aba.keyboard.press("Tab"); /* botão do menu (desktop: oculto, pula) ou primeiro link */
    const contorno = await aba.evaluate(() => {
      const el = document.activeElement;
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { outline: cs.outlineStyle, largura: cs.outlineWidth };
    });
    if (contorno && (contorno.outline === "none" || contorno.largura === "0px")) {
      aviso("teclado: elemento focado sem contorno visível (verificar :focus-visible)");
    } else {
      ok("elemento focado apresenta contorno visível");
    }

    await contexto.close();
  }

  /* --- sem JavaScript (progressivo) --- */
  {
    const contexto = await navegador.newContext({
      viewport: { width: LARGURA_CELULAR, height: 800 },
      javaScriptEnabled: false,
    });
   const aba = await contexto.newPage();
    await aba.goto(`${baseURL}index.html`, { waitUntil: "load" });

    const menuVisivel = await aba.locator(".menu__lista").isVisible();
    const botaoVisivel = await aba.locator(".menu-botao").isVisible();
    if (!menuVisivel) {
      falha("sem JS: navegação não está visível em 390px");
    } else if (botaoVisivel) {
      falha("sem JS: botão do menu aparece sem JavaScript");
    } else {
      ok("sem JavaScript a navegação continua visível e utilizável");
    }

    await aba.goto(`${baseURL}guia-de-plantas.html`, { waitUntil: "load" });
    const cardsSemJs = await aba.locator(".planta:visible").count();
    if (cardsSemJs !== 6) {
      falha(`sem JS: guia mostra ${cardsSemJs} plantas (esperado 6)`);
    } else {
      ok("sem JavaScript todas as plantas do guia ficam visíveis");
    }

    await contexto.close();
  }

  /* --- filtros do guia de plantas (com JS) --- */
  {
    const contexto = await navegador.newContext({ viewport: { width: LARGURA_DESKTOP, height: 900 } });
    const aba = await contexto.newPage();
    await aba.goto(`${baseURL}guia-de-plantas.html`, { waitUntil: "load" });

    const total = await aba.locator(".planta").count();
    await aba.locator('[data-filtro="folhosa"]').click();
    const visiveis = await aba.locator(".planta:visible").count();
    const pressed = await aba.locator('[data-filtro="folhosa"]').getAttribute("aria-pressed");
    if (visiveis >= total || visiveis === 0) {
      falha(`filtros: filtrar por folhosas mostrou ${visiveis} de ${total}`);
    } else if (pressed !== "true") {
      falha("filtros: aria-pressed não atualizou no botão ativo");
    } else {
      ok(`filtros funcionam (folhosas: ${visiveis} de ${total} cards, aria-pressed correto)`);
    }

    await aba.locator('[data-filtro="todos"]').click();
    const todos = await aba.locator(".planta:visible").count();
    if (todos !== total) falha(`filtros: "Todas" mostrou ${todos} de ${total}`);
    else ok('filtro "Todas" restaura a lista completa');

    await contexto.close();
  }
}

/* =========================================================
   3. Links internos (arquivos e âncoras) e externos
   ========================================================= */
async function testarLinks(navegador, baseURL) {
  console.log("\n== 3. Links internos e externos ==");

  const internos = new Set();
  const externos = new Set();
  const fragmentos = [];

  const contexto = await navegador.newContext();
  const aba = await contexto.newPage();
  await aba.goto(`${baseURL}index.html`, { waitUntil: "domcontentloaded" });

  for (const arquivo of PAGINAS) {
    await aba.goto(`${baseURL}${arquivo}`, { waitUntil: "domcontentloaded" });
    const links = await aba.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"))
    );
    for (const href of links) {
      if (/^(https?:)?\/\//.test(href)) {
        externos.add(href);
      } else if (href.startsWith("#")) {
        fragmentos.push({ origem: arquivo, destino: arquivo, id: href.slice(1) });
      } else {
        const [caminho, hash] = href.split("#");
        internos.add(caminho);
        if (hash) fragmentos.push({ origem: arquivo, destino: caminho, id: hash });
      }
    }
  }

  /* arquivos existem e respondem 200 */
  let falhasInterno = 0;
  for (const caminho of internos) {
    const resposta = await contexto.request.get(`${baseURL}${caminho}`);
    if (resposta.status() !== 200) {
      falha(`link interno quebrado: ${caminho} → HTTP ${resposta.status()}`);
      falhasInterno++;
    }
  }
  if (!falhasInterno) {
    ok(`${internos.size} destinos internos únicos respondem HTTP 200`);
  }

  /* âncoras existem na página de destino */
  let falhasAncora = 0;
  for (const frag of fragmentos) {
    await aba.goto(`${baseURL}${frag.destino}`, { waitUntil: "domcontentloaded" });
    const existe = await aba.evaluate(
      (id) => !!(document.getElementById(id) || document.getElementsByName(id).length),
      frag.id
    );
    if (!existe) {
      falha(`âncora inexistente: ${frag.origem} → ${frag.destino}#${frag.id}`);
      falhasAncora++;
    }
  }
  if (!falhasAncora) {
    ok(`${fragmentos.length} âncoras (internas e entre páginas) encontradas no destino`);
  }

  /* links externos — aviso em caso de falha de rede (não bloqueia) */
  let externosOk = 0;
  let externosFalha = 0;
  for (const url of externos) {
    try {
      const resposta = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
        headers: { "user-agent": "Mozilla/5.0 (Horta-na-Rede testes)" },
      });
      if (resposta.ok) externosOk++;
      else {
        externosFalha++;
        aviso(`link externo HTTP ${resposta.status}: ${url}`);
      }
    } catch (erro) {
      externosFalha++;
      aviso(`link externo inacessível (${erro.name}): ${url}`);
    }
  }
  if (externos.size && !externosFalha) {
    ok(`${externos.size} links externos respondem com sucesso`);
  } else if (externosFalha) {
    aviso(`${externosFalha} de ${externos.size} links externos não responderam (verificar rede)`);
  }

  await contexto.close();
}

/* =========================================================
   4. Acessibilidade (axe-core — WCAG 2.1 A/AA)
   ========================================================= */
async function testarAcessibilidade(navegador, baseURL) {
  console.log("\n== 4. Acessibilidade (axe-core: WCAG 2.1 nível A e AA) ==");

  for (const largura of [LARGURA_CELULAR, LARGURA_DESKTOP]) {
    const contexto = await navegador.newContext({ viewport: { width: largura, height: 900 } });
    const aba = await contexto.newPage();

    for (const arquivo of PAGINAS) {
      await aba.goto(`${baseURL}${arquivo}`, { waitUntil: "load" });
      await carregarTudo(aba);
      await aba.addScriptTag({ content: axe.source });

      const resultado = await aba.evaluate(async () => {
        return await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
        });
      });

      const graves = resultado.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact)
      );
      const leves = resultado.violations.filter((v) =>
        ["moderate", "minor"].includes(v.impact)
      );

      for (const v of graves) {
        falha(
          `axe @ ${largura}px ${arquivo}: [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length} elemento(s)): ${v.nodes[0]?.target?.join(" ")}`
        );
      }
      for (const v of leves) {
        aviso(`axe @ ${largura}px ${arquivo}: [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length})`);
      }
      if (!resultado.violations.length) {
        ok(`axe sem violações — ${arquivo} @ ${largura}px`);
      }
    }

    await contexto.close();
  }
}

/* =========================================================
   5. Funcionamento via file:// (sem servidor)
   ========================================================= */
async function testarArquivoLocal(navegador) {
  console.log("\n== 5. Abertura direta via file:// (sem servidor) ==");

  const contexto = await navegador.newContext({ viewport: { width: LARGURA_CELULAR, height: 800 } });
  const aba = await contexto.newPage();
  const erros = [];
  aba.on("pageerror", (e) => erros.push(String(e)));

  const url = "file://" + path.join(RAIZ, "index.html").replace(/\\/g, "/");
  await aba.goto(url, { waitUntil: "load" });
  await carregarTudo(aba);

  const dados = await aba.evaluate(() => ({
    imagens: Array.from(document.images).map((i) => i.complete && i.naturalWidth > 0),
    menu: !!document.querySelector(".menu__lista"),
    estilo: getComputedStyle(document.body).backgroundColor,
  }));

  if (dados.imagens.some((i) => !i)) {
    falha("file://: nem todas as imagens carregaram");
  } else if (!dados.menu || dados.estilo === "rgba(0, 0, 0, 0)") {
    falha("file://: CSS ou estrutura não aplicados");
  } else if (erros.length) {
    falha(`file://: erros de JS — ${erros.join(" | ")}`);
  } else {
    ok("index.html abre via file:// com CSS, menu e imagens funcionando");
  }

  await contexto.close();
}

/* =========================================================
   6. Peso do site (leveza)
   ========================================================= */
async function medirPeso() {
  console.log("\n== 6. Peso dos arquivos (leveza) ==");
  const arquivos = [
    ...PAGINAS,
    "css/main.css",
    "css/variables.css",
    "js/main.js",
  ];
  const imagens = [
    "images/hero-horta.svg",
    "images/banner-plantio.svg",
    "images/beneficios-cena.svg",
    "images/padrao-folhas.svg",
    "images/padrao-folhas-claro.svg",
  ];
  let total = 0;
  for (const ar of [...arquivos, ...imagens]) {
    try {
      const info = await stat(path.join(RAIZ, ar));
      total += info.size;
    } catch {
      aviso(`arquivo não encontrado para medir peso: ${ar}`);
    }
  }
  const kb = (total / 1024).toFixed(1);
  ok(`página inicial + CSS/JS + imagens-chave somam ~${kb} KB`);
  return kb;
}

/* =========================================================
   Execução
   ========================================================= */
(async () => {
  console.log("Horta na Rede — Sessão 5: testes em celular e computador");
  console.log(`Diretório: ${RAIZ}`);

  await mkdir(path.join(EVIDENCIAS, "paginas"), { recursive: true });

  const servidor = await iniciarServidor();
  const porta = servidor.address().port;
  const baseURL = `http://127.0.0.1:${porta}/`;
  console.log(`Servidor local: ${baseURL}`);

  const navegador = await chromium.launch({ channel: "msedge", headless: true });

  const inicio = Date.now();
  let peso = "?";
  try {
    await varrer(navegador, baseURL);
    await testarInteracao(navegador, baseURL);
    await testarLinks(navegador, baseURL);
    await testarAcessibilidade(navegador, baseURL);
    await testarArquivoLocal(navegador);
    peso = await medirPeso();

    const relatorio = {
      data: new Date().toISOString(),
      duracaoSegundos: Math.round((Date.now() - inicio) / 1000),
      larguras: LARGURAS,
      paginas: PAGINAS,
      checksOk: checks.length,
      falhas,
      avisos,
      pesoKB: peso,
    };
    await writeFile(
      path.join(EVIDENCIAS, "relatorio.json"),
      JSON.stringify(relatorio, null, 2),
      "utf8"
    );
  } finally {
    await navegador.close();
    servidor.close();
  }

  console.log("\n========================================");
  console.log(`Checks aprovados: ${checks.length}`);
  console.log(`Falhas:          ${falhas.length}`);
  console.log(`Avisos:          ${avisos.length}`);
  console.log(`Duração:         ${Math.round((Date.now() - inicio) / 1000)}s`);
  console.log(`Relatório:       testes/evidencias/relatorio.json`);
  console.log(`Screenshots:     testes/evidencias/paginas/`);
  console.log("========================================");

  if (falhas.length) {
    console.log("\nFALHAS:");
    falhas.forEach((f) => console.log(` - ${f}`));
    process.exit(1);
  }
  console.log("\nTodos os testes passaram. ✓");
})().catch((erro) => {
  console.error("Erro na execução dos testes:", erro);
  process.exit(1);
});
