// Genera la web estática en dist/.  Uso: npm run build
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { pages, landings, redirects } from "./src/pages.mjs";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(ROOT, "dist");
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));
const define = { __SITE_CONFIG__: JSON.stringify(config), "process.env.NODE_ENV": '"production"' };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "public"), DIST, { recursive: true });

const NAV = [
  ["inicio", "/", "Inicio"], ["alojamiento", "/alojamiento/", "La Casuta"], ["retiros", "/retiros/", "Retiros"],
  ["trufiturismo", "/trufiturismo/", "Trufiturismo"], ["excursiones", "/excursiones/", "Excursiones"],
  ["productos", "/productos/", "Productos"], ["nosotros", "/nosotros/", "Nosotros"], ["contacto", "/contacto/", "Contacto"],
];

const header = (active) => `
<a class="skip" href="#main">Saltar al contenido</a>
<div class="qp-header" role="banner"><div class="qp-wrap">
  <a class="qp-brand" href="/"><img src="/assets/img/icon-180.png" alt="" width="42" height="42">El Quint Pi</a>
  <button class="qp-menu" aria-expanded="false" aria-controls="qp-nav" onclick="var n=document.getElementById('qp-nav');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))">Menú</button>
  <div class="qp-nav" id="qp-nav" role="navigation" aria-label="Principal">
    ${NAV.map(([k, h, t]) => `<a href="${h}"${k === active ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
    <a class="qp-cta" href="/reservas/"${active === "reservas" ? ' aria-current="page"' : ""}>Reservar</a>
  </div>
</div></div>`;

const footer = () => `
<div class="qp-footer" role="contentinfo"><div class="qp-wrap">
  <div class="qp-cols">
    <div><h4>El Quint Pi</h4><p>Villa ecosostenible entre pinos centenarios.<br>${esc(config.direccion)}.</p>
      <p>${[config.whatsapp && `<a href="https://wa.me/${config.whatsapp.replace(/\D/g, "")}" rel="noopener">WhatsApp</a>`, config.email && `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>`, config.instagram && `<a href="${esc(config.instagram)}" rel="noopener">Instagram</a>`, config.facebook && `<a href="${esc(config.facebook)}" rel="noopener">Facebook</a>`].filter(Boolean).join(" · ") || `<a href="/contacto/">Contacto</a>`}</p></div>
    <div><h4>Experiencias</h4><ul><li><a href="/alojamiento/">La Casuta</a></li><li><a href="/retiros/">Retiros</a></li><li><a href="/trufiturismo/">Trufiturismo</a></li><li><a href="/excursiones/">Excursiones</a></li></ul></div>
    <div><h4>Más</h4><ul><li><a href="/productos/">Productos ecológicos</a></li><li><a href="/nosotros/">Nuestra historia</a></li><li><a href="/reservas/">Reservas</a></li><li><a href="/contacto/">Contacto</a></li></ul></div>
  </div>
  <div class="qp-bottom"><span>© ${new Date().getFullYear()} El Quint Pi · Higueruela</span><span><a href="/aviso-legal/">Aviso legal</a> · <a href="/privacidad/">Privacidad</a></span></div>
</div></div>`;

const head = ({ title, description, path: p, noindex }, css = "/assets/site.css") => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${config.siteUrl}${p}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${config.siteUrl}${p}">
<meta property="og:image" content="${config.siteUrl}/assets/img/og-elquintpi.jpg">
<meta property="og:locale" content="es_ES">
<meta name="theme-color" content="#F4EDE2">
<link rel="icon" href="/assets/img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="stylesheet" href="${css}">`;

const outFile = (p) => path.join(DIST, p.endsWith(".html") ? p : path.join(p, "index.html"));
const write = (p, html) => { const f = outFile(p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

// 1) Páginas estáticas
const ld = {
  "@context": "https://schema.org", "@type": "LodgingBusiness", name: "El Quint Pi", url: config.siteUrl,
  image: `${config.siteUrl}/assets/img/og-elquintpi.jpg`, petsAllowed: true,
  address: { "@type": "PostalAddress", addressLocality: "Higueruela", addressRegion: "Albacete", addressCountry: "ES" },
  ...(config.telefono ? { telephone: config.telefono } : {}), ...(config.email ? { email: config.email } : {}),
};
for (const pg of pages(config)) {
  write(pg.path, `${head(pg)}
${pg.path === "/" ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
</head>
<body>${header(pg.nav)}
<main id="main">${pg.body}</main>${footer()}
</body></html>`);
}

// 2) Landings React: se prerenderiza el HTML (rápido y visible para Google) y luego se activa en el navegador
const tmp = path.join(ROOT, ".tmp");
fs.mkdirSync(tmp, { recursive: true });
const { renderToString } = await import("react-dom/server");
for (const l of landings) {
  const app = path.join(ROOT, "src/landings", l.dir, "App.jsx");
  const ssrOut = path.join(tmp, `${l.dir}.ssr.mjs`);
  await build({ entryPoints: [app], bundle: true, format: "esm", platform: "node", outfile: ssrOut, jsx: "transform", define, external: ["react", "react-dom"], logLevel: "error" });
  const { default: App } = await import(pathToFileURL(ssrOut).href + `?t=${Date.now()}`);
  const React = (await import("react")).default;
  // React escapa el contenido de <style> al prerenderizar: se restaura aquí
  const unesc = (t) => t.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
  const html = renderToString(React.createElement(App)).replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, b, c) => a + unesc(b) + c);

  const entry = path.join(tmp, `${l.dir}.entry.jsx`);
  fs.writeFileSync(entry, `import React from "react";\nimport { createRoot } from "preact/compat/client";\nimport App from ${JSON.stringify(app)};\ncreateRoot(document.getElementById("root")).render(<App />);\n`);
  await build({ entryPoints: [entry], bundle: true, minify: true, format: "iife", target: "es2018", outfile: path.join(DIST, "assets/js", `${l.dir}.js`), define, logLevel: "error",
    // Preact: misma API que React pero ~10 veces más ligero
    alias: { react: "preact/compat", "react-dom": "preact/compat", "react/jsx-runtime": "preact/jsx-runtime" } });

  write(l.path, `${head(l, "/assets/chrome.css")}
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<style>#root{position:relative}${l.css || ""}</style>
</head>
<body>${header(l.nav)}
<div id="root">${html}</div>
${footer()}
<script src="/assets/js/${l.dir}.js" defer></script>
</body></html>`);
}
fs.rmSync(tmp, { recursive: true, force: true });

// 3) Redirecciones desde las URL de WordPress
for (const [from, to] of redirects) {
  write(from, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Redirigiendo…</title><meta name="robots" content="noindex"><link rel="canonical" href="${config.siteUrl}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">Continuar</a></body></html>`);
}
fs.writeFileSync(path.join(DIST, "_redirects"), redirects.map(([f, t]) => `${f} ${t} 301\n${f.replace(/\/$/, "")} ${t} 301`).join("\n") + "\n/wp-admin/* / 301\n/wp-login.php / 301\n");
fs.writeFileSync(path.join(DIST, ".htaccess"), `ErrorDocument 404 /404.html
Options -Indexes
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
${redirects.map(([f, t]) => `RewriteRule ^${f.slice(1).replace(/\/$/, "")}/?$ ${t} [L,R=301]`).join("\n")}
RewriteRule ^(wp-admin|wp-login\\.php|xmlrpc\\.php) / [L,R=301]
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml
</IfModule>
`);
fs.writeFileSync(path.join(DIST, "_headers"), `/assets/*\n  Cache-Control: public, max-age=2592000\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);

// 4) SEO
const urls = [...pages(config).filter((p) => !p.noindex).map((p) => p.path), ...landings.map((l) => l.path)];
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${config.siteUrl}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`);
console.log("Web generada en dist/ ·", urls.length, "páginas indexables");
