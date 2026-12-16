// Commun à preparer-og et check-og : les images de partage annoncées par
// les pages compilées (.next/server/app/**/*.html).
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
export const PUBLIC = join(RACINE, "public");
const APP = join(RACINE, ".next/server/app");

function* html(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

const meta = (doc, attr, nom) =>
  [...doc.matchAll(new RegExp(`<meta ${attr}="${nom}" content="([^"]*)"`, "g"))].map((m) => m[1]);

/** [{ page, og: [{url,width,height,alt}], twitter: [url] }] */
export function pagesCompilees() {
  if (!existsSync(APP)) throw new Error("Pas de .next/server/app : lancer `next build` d'abord.");
  const out = [];
  for (const f of html(APP)) {
    const doc = readFileSync(f, "utf8");
    if (/<meta name="robots" content="[^"]*noindex/.test(doc) && !meta(doc, "property", "og:image").length) continue;
    const urls = meta(doc, "property", "og:image");
    const w = meta(doc, "property", "og:image:width");
    const h = meta(doc, "property", "og:image:height");
    const a = meta(doc, "property", "og:image:alt");
    out.push({
      page: f.slice(APP.length).replace(/\.html$/, "") || "/",
      og: urls.map((url, i) => ({ url, width: w[i], height: h[i], alt: a[i] })),
      twitter: meta(doc, "name", "twitter:image"),
    });
  }
  return out;
}

/** https://…/images/og/x.jpg → /images/og/x.jpg */
export const chemin = (url) => new URL(url, "https://x.invalid").pathname;
