import RacineSite, { metadata as racine } from "../RacineSite";

// Layout racine des pages françaises (tout le site sauf /en/…) : lang="fr-CA".
export const metadata = racine;

export default function LayoutFr({ children }) {
  return <RacineSite lang="fr-CA">{children}</RacineSite>;
}
