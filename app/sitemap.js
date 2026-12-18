import { company, services, cities, blogPosts } from "@/components/data";

const BASE = company.baseUrl;

export default function sitemap() {
  // Seuls les articles ont une date éditoriale connue.

  const staticRoutes = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/realisations`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/calculatrice`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/renouvellement`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/soumission`, changeFrequency: "monthly", priority: 0.8 },
    // La porte d'entrée des campagnes : indexable, donc annoncée.
    { url: `${BASE}/simulateur`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/secteur`, changeFrequency: "monthly", priority: 0.8 },
    // Page de secteur à part (pas dans `cities`) : les commerces du Vieux-Montréal.
    { url: `${BASE}/secteur/vieux-montreal`, changeFrequency: "monthly", priority: 0.85 },
    // Version anglaise de l'éclairage permanent (hreflang en-CA, 2026-12-09).
    { url: `${BASE}/en/permanent-lighting`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/en/christmas-light-installation` },
  ];

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const cityRoutes = cities.map((c) => ({
    url: `${BASE}/secteur/${c.slug}`,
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
