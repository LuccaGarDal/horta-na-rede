/* Diagnóstico: lista todos os nós com falha de contraste do axe-core */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import axe from "axe-core";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "..");
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml" };

const servidor = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const buf = await readFile(path.resolve(RAIZ, "." + p));
    res.writeHead(200, { "content-type": MIME[path.extname(p)] || "application/octet-stream" }).end(buf);
  } catch { res.writeHead(404).end("nf"); }
});
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${servidor.address().port}/`;

const nav = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await nav.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

for (const arquivo of process.argv.slice(2)) {
  await page.goto(base + arquivo, { waitUntil: "load" });
  /* Remove temporariamente os padrões de fundo para o axe conseguir
     calcular o contraste (eles são decorativos e de baixíssima opacidade) */
  await page.addStyleTag({
    content: `
      .hero { background: #FAF9F4 !important; }
      .hero::after { display: none !important; }
      .faixa { background: #F8EFD8 !important; }
      .secao--textura { background-image: none !important; }
      .chamada { background: #285943 !important; }
      .banner__visual { background: #EEF3EA !important; }
      .hero__destaque { background: #E8C66A !important; }
    `,
  });
  await page.addScriptTag({ content: axe.source });
  const r = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } }));
  console.log(`\n### ${arquivo}`);
  for (const v of r.violations) {
    for (const n of v.nodes) {
      console.log(`- ${n.target.join(" ")}\n    ${n.failureSummary?.replace(/\n/g, " ")}`);
    }
  }
  for (const i of r.incomplete) {
    console.log(`(incompleto) ${i.id}: ${i.nodes.length} nós`);
    for (const n of i.nodes) {
      console.log(`  ~ ${n.target.join(" ")}\n      ${n.failureSummary?.replace(/\n/g, " ")?.slice(0, 240)}`);
    }
  }
}

await nav.close();
servidor.close();
