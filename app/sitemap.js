import { company, services, cities, blogPosts } from "@/components/data";

const BASE = company.baseUrl;

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/realisations`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/calculatrice`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/renouvellement`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/soumission`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // La porte d'entrée des campagnes : indexable, donc annoncée.
    { url: `${BASE}/simulateur`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/secteur`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // Page de secteur à part (pas dans `cities`) : les commerces du Vieux-Montréal.
    { url: `${BASE}/secteur/vieux-montreal`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Version anglaise de l'éclairage permanent (hreflang en-CA, 2026-12-09).
    { url: `${BASE}/en/permanent-lighting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    // Règlement du concours Meta « Gagnez votre installation 2026 ».
    { url: `${BASE}/concours`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const cityRoutes = cities.map((c) => ({
    url: `${BASE}/secteur/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Plus de matrice service × ville (2026-12-01) : les 57 pages sont
  // redirigées en 301 (next.config.mjs, lib/redirections-secteur.mjs).

  const blogRoutes = blogPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...cityRoutes,
    ...blogRoutes,
  ];
}
