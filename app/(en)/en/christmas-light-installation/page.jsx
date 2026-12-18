import Image from "next/image";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { HeroPage, MARINE, MARINE_PROFOND } from "@/components/sections";
import { CTAButton } from "@/components/ui";
import { ServiceJsonLd } from "@/components/jsonld";
import { company, findService, serviceArea, serviceOptions } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { imageOG } from "@/lib/og";

const path = "/en/christmas-light-installation";
const french = "/services/lumieres-de-noel-residentiel";
const title = "Christmas Light Installation in Greater Montreal";
const description = "Custom Christmas lights for homes in Montreal, Laval and the West Island. We supply, install, maintain, remove and store your lights. Get a written quote.";
const service = findService("lumieres-de-noel-residentiel");
const photo = { ...PHOTOS["beaconsfield-26-02"], portrait: PHOTOS["beaconsfield-26-04"].src, alt: "Warm white bulbs along the gables and eaves of a two-storey home in Beaconsfield" };
const images = [imageOG(service.heroImage, "Residential Christmas roofline lighting")];
const price = "$" + company.priceFrom.replace(/[^0-9]/g, "").replace(/(\d)(\d{3})$/, "$1,$2");

export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: path, languages: { "fr-CA": french, "en-CA": path, "x-default": french } },
  openGraph: { title, description, url: path, locale: "en_CA", alternateLocale: ["fr_CA"], images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ChristmasLights() {
  return (
    <>
      <ServiceJsonLd service={service} areaServed={serviceArea} urlPath={path}
        type="Residential Christmas light installation" nom={title} description={description} langue="en-CA" />
      <HeroPage photo={photo} titre={title} phrase="We supply the lights, maintain them through the holidays and take them down in January."
        confiance={false} ligne={["Custom outdoor lighting", "From " + price + " CAD", "Removal and storage included"]}
        boutons={<>
          <CTAButton href="#quote" variant="creme">Get a written quote</CTAButton>
          <CTAButton href="#project" variant="outlineCreme" className="bouton--lien-mobile">See the Beaconsfield project</CTAButton>
        </>} />
      <section id="project" className="seasonal-project" style={{ background: MARINE_PROFOND }}>
        <div className="container bloc-formulaire">
          <Link className="lien-texte" href={french} lang="fr">Version française →</Link>
          <h2>Warm white lights in Beaconsfield</h2>
          <p>For this two-storey home, we followed the pitch of each gable with warm white bulbs and continued the line across the double garage. For a similar look on your West Island home, start with the front roofline. Tell us if you’d also like to frame the porch or light a favourite tree.</p>
          <figure>
            <Image sizes="(max-width: 768px) 100vw, 720px" src={PHOTOS["beaconsfield-26-07"].src} alt="Warm white Christmas lights on the gables, porch and garage in Beaconsfield" width="1600" height="900" loading="lazy" />
            <figcaption><Link href="/secteur/beaconsfield" hrefLang="fr-CA">More Beaconsfield photos (French) →</Link></figcaption>
          </figure>
          <h2>What does installation cost?</h2>
          <p>Residential projects start at {price} CAD. The length and height of your roofline, access and the trees you choose affect the price. We provide commercial-grade LED lights, clips and timers. If a bulb goes out during the season, our team returns to fix it at no extra charge.</p>
          <h2>When should I book?</h2>
          <p>Get in touch in early fall for the widest choice of installation dates. We serve Montreal, the West Island, Laval, the North Shore and the South Shore. See our <Link href="/secteur/blainville" hrefLang="fr-CA">Blainville roofline project (French)</Link> for an example of how we light a three-gable home. After the holidays we take down the lights in January and store them for next season.</p>
          <p>Want to leave them up year-round? <Link href="/en/permanent-lighting" className="lien-texte">Explore permanent lighting →</Link></p>
        </div>
      </section>
      <section id="quote" className="seasonal-project" style={{ background: MARINE }}>
        <div className="container bloc-formulaire">
          <h2>Get your Christmas lighting quote</h2>
          <p>We’ll text you to arrange a short call with Yahir. We measure your roof using Google Maps and send a firm price in writing. You decide whether to book.</p>
          <p>Prefer to talk? <a href={company.phoneHref} className="lien-texte">{company.phoneDisplay}</a></p>
          <QuoteForm english source="Residential Christmas lights — English" serviceInitial={serviceOptions[0]} variante="sombre" redirectSrc="seasonal-en" />
        </div>
      </section>
    </>
  );
}
