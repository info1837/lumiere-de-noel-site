import { notFound } from "next/navigation";

// Deux layouts racines (fr / en, 2026-12-09) : Next 14 ne sert plus
// app/not-found.jsx pour une URL inconnue. Cette route attrape tout ce
// qu'aucune autre ne sert et rend le 404 du site (app/(fr)/not-found.jsx).
export default function Inconnu() {
  notFound();
}
