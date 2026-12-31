import { createElement } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { PassThrough } from "node:stream";

const clientRoot = resolve(import.meta.dirname, "..");
const outputDirectory = resolve(clientRoot, "dist");
const vite = await createServer({ configFile: resolve(clientRoot, "vite.config.js"), optimizeDeps: { noDiscovery: true, entries: [] }, server: { middlewareMode: true }, appType: "custom" });

function escapeHTML(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function replaceMeta(html, attribute, name, content) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tag = new RegExp(`<meta(?=[^>]*\\b${attribute}=["']${escapedName}["'])[^>]*>`, "i");
  const replacement = `<meta ${attribute}="${name}" content="${escapeHTML(content)}" />`;
  return tag.test(html) ? html.replace(tag, replacement) : html.replace("</head>", `  ${replacement}\n  </head>`);
}

function renderWhenReady(element) {
  return new Promise((resolveHTML, reject) => {
    const output = new PassThrough();
    let markup = "";
    output.setEncoding("utf8");
    output.on("data", (chunk) => { markup += chunk; });
    output.on("end", () => resolveHTML(markup));
    output.on("error", reject);
    const stream = renderToPipeableStream(element, {
      onAllReady: () => stream.pipe(output),
      onShellError: reject,
      onError: reject,
    });
  });
}

try {
  const [{ AppContent }, { SEOCollectorContext }, { servicePages }] = await Promise.all([
    vite.ssrLoadModule("/src/App.jsx"),
    vite.ssrLoadModule("/src/components/SEO/SEO.jsx"),
    vite.ssrLoadModule("/src/data/seoContent.js"),
  ]);
  const routes = [
    "/", "/about", "/contact", "/services", "/countries", "/faq",
    "/document-checklist", "/process", "/consultation", "/login",
    ...servicePages.map(({ slug }) => `/${slug}`),
  ];
  const template = await readFile(resolve(outputDirectory, "index.html"), "utf8");
  const manifest = JSON.parse(await readFile(resolve(outputDirectory, ".vite/manifest.json"), "utf8"));
  const builtAssets = Object.entries(manifest)
    .filter(([source]) => source.startsWith("src/assets/"))
    .map(([source, output]) => [
      `/${source}`,
      `/${output.file}`,
    ]);

  for (const path of routes) {
    const head = {};
    const app = createElement(SEOCollectorContext.Provider, { value: (seo) => Object.assign(head, seo) },
      createElement(StaticRouter, { location: path }, createElement(AppContent)));
    const body = await renderWhenReady(app);
    if (!head.title || !head.description) throw new Error(`SEO metadata was not collected for ${path}`);

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHTML(head.title)}</title>`)
      .replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
    for (const [source, built] of builtAssets) html = html.replaceAll(source, built);
    html = replaceMeta(html, "name", "description", head.description);
    html = replaceMeta(html, "name", "robots", head.robots);
    html = replaceMeta(html, "property", "og:title", head.title);
    html = replaceMeta(html, "property", "og:description", head.description);
    html = replaceMeta(html, "property", "og:url", head.canonical);
    html = replaceMeta(html, "property", "og:type", "website");
    html = replaceMeta(html, "property", "og:image", head.imageUrl);
    html = replaceMeta(html, "name", "twitter:card", "summary_large_image");
    html = replaceMeta(html, "name", "twitter:title", head.title);
    html = replaceMeta(html, "name", "twitter:description", head.description);
    html = replaceMeta(html, "name", "twitter:image", head.imageUrl);
    html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHTML(head.canonical)}" />`);
    const structuredData = head.schema.map((entry) => `<script type="application/ld+json" data-seo-schema="true">${JSON.stringify(entry).replaceAll("<", "\\u003c")}</script>`).join("\n    ");
    html = html.replace("</head>", `  ${structuredData}\n  </head>`);

    const destination = path === "/" ? resolve(outputDirectory, "index.html") : resolve(outputDirectory, path.slice(1), "index.html");
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, html, "utf8");
  }
  console.log(`Prerendered ${routes.length} public routes.`);
} finally {
  await vite.close();
}
