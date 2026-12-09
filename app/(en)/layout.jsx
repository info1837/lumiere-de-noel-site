import RacineSite, { metadata as racine } from "../RacineSite";

// Layout racine des pages anglaises (/en/…) : lang="en-CA" sur <html>.
export const metadata = { ...racine, openGraph: { ...racine.openGraph, locale: "en_CA" } };

export default function LayoutEn({ children }) {
  return <RacineSite lang="en-CA">{children}</RacineSite>;
}
