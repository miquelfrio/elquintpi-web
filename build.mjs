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

const AVISAME = "Hola, me gustaría que me avisarais si el proyecto de El Quint Pi sale adelante.";
const waLink = (text) => config.whatsapp ? `https://wa.me/${config.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}` : config.email ? `mailto:${config.email}?subject=${encodeURIComponent("Proyecto El Quint Pi")}` : "/contacto/";

const header = (active) => `
<a class="skip" href="#main">Saltar al contenido</a>
<div class="qp-header" role="banner"><div class="qp-wrap">
  <a class="qp-brand" href="/"><img src="/assets/img/icon-180.png" alt="" width="42" height="42">El Quint Pi</a>
  <button class="qp-menu" aria-expanded="false" aria-controls="qp-nav" onclick="var n=document.getElementById('qp-nav');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))">Menú</button>
  <div class="qp-nav" id="qp-nav" role="navigation" aria-label="Principal">
    ${NAV.map(([k, h, t]) => `<a href="${h}"${k === active ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
    <a class="qp-cta" href="/reservas/"${active === "reservas" ? ' aria-current="page"' : ""}>Avísame</a>
  </div>
</div></div>
<div class="qp-aviso" role="note"><div class="qp-wrap"><span><b>Proyecto no definitivo, a medio o largo plazo.</b> Nada de lo que ves está en servicio ni se puede contratar, y La Casuta no tiene licencia turística.</span><a href="/aviso-legal/">Más información</a></div></div>`;

const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></svg>`;
const floatingWa = () => config.whatsapp ? `<a class="qp-wa" href="${waLink("Hola, tengo una pregunta sobre El Quint Pi.")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${waIcon}<span>¿Hablamos?</span></a>` : "";

// Banner del libro de Miquel (imagen de escritorio o de móvil según la pantalla)
const bookBanner = `
<aside class="qp-libro" aria-label="Libro: El gran lobo gris de Higueruela"><div class="qp-wrap">
  <picture>
    <source media="(max-width: 700px)" srcset="/assets/img/libro-lobo-mob-720.webp 720w, /assets/img/libro-lobo-mob-1080.webp 1080w" sizes="calc(100vw - 40px)" width="1080" height="1350">
    <img src="/assets/img/libro-lobo-desk-1920.webp" srcset="/assets/img/libro-lobo-desk-1280.webp 1280w, /assets/img/libro-lobo-desk-1920.webp 1920w, /assets/img/libro-lobo-desk-2880.webp 2880w" sizes="(max-width: 1200px) calc(100vw - 40px), 1160px" width="1920" height="600" loading="lazy" decoding="async" alt="El gran lobo gris de Higueruela, trilogía de Miquel Hernández Espuig. «Hay historias que la tierra solo susurra cuando cree que nadie la escucha.» Un lobo que guarda la memoria de un pueblo. Una niña que tendrá que heredarla. Llega en 2027.">
  </picture>
</div></aside>`;

const footer = () => `${bookBanner}
<div class="qp-footer" role="contentinfo"><div class="qp-wrap">
  <div class="qp-cols">
    <div><h4>El Quint Pi</h4><p>Cabaña centenaria entre pinos.<br>${esc(config.direccion)}.</p>
      <p>${[config.whatsapp && `<a href="https://wa.me/${config.whatsapp.replace(/\D/g, "")}" rel="noopener">WhatsApp</a>`, config.email && `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>`, config.instagram && `<a href="${esc(config.instagram)}" rel="noopener">Instagram</a>`, config.facebook && `<a href="${esc(config.facebook)}" rel="noopener">Facebook</a>`].filter(Boolean).join(" · ") || `<a href="/contacto/">Contacto</a>`}</p></div>
    <div><h4>Experiencias</h4><ul><li><a href="/alojamiento/">La Casuta</a></li><li><a href="/retiros/">Retiros</a></li><li><a href="/trufiturismo/">Trufiturismo</a></li><li><a href="/excursiones/">Excursiones</a></li></ul></div>
    <div><h4>Más</h4><ul><li><a href="/productos/">Productos de la tierra</a></li><li><a href="/nosotros/">Nuestra historia</a></li><li><a href="/reservas/">Lista de interés</a></li><li><a href="/contacto/">Contacto</a></li></ul></div>
  </div>
  <div class="qp-bottom"><span>© ${new Date().getFullYear()} El Quint Pi · Higueruela · Proyecto no definitivo: sin servicios ni reservas${config.titular ? ` · ${esc(config.titular)}` : ""}${config.registro ? ` · Registro turístico ${esc(config.registro)}` : ""}</span><span><a href="/aviso-legal/">Aviso legal</a> · <a href="/privacidad/">Privacidad</a></span></div>
</div></div>
${floatingWa()}`;

// Cloudflare Web Analytics (sin cookies). Solo se añade si config.json tiene el token del sitio.
const analytics = config.cfAnalyticsToken
  ? `\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: config.cfAnalyticsToken })}'></script>`
  : "";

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
  "@context": "https://schema.org", "@type": "Place", name: "El Quint Pi", url: config.siteUrl,
  description: "Finca con una cabaña centenaria entre pinos a 2 km de Higueruela (Albacete). Proyecto no definitivo; no ofrece alojamiento ni servicios.",
  image: `${config.siteUrl}/assets/img/og-elquintpi.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Higueruela", addressRegion: "Albacete", addressCountry: "ES" },
  ...(config.telefono ? { telephone: config.telefono } : {}), ...(config.email ? { email: config.email } : {}),
  ...([config.instagram, config.facebook].filter(Boolean).length ? { sameAs: [config.instagram, config.facebook].filter(Boolean) } : {}),
};
for (const pg of pages(config)) {
  write(pg.path, `${head(pg)}
${["/", "/alojamiento/"].includes(pg.path) ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
</head>
<body>${header(pg.nav)}
<main id="main">${pg.body}</main>${footer()}${analytics}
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
<script src="/assets/js/${l.dir}.js" defer></script>${analytics}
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
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${config.siteUrl}${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`);
console.log("Web generada en dist/ ·", urls.length, "páginas indexables");
