import { pricingTiers } from "@/constants/pricing";

/**
 * Fixed schema.org @ids shared across Lorenzo's sites: lscaturchio.xyz defines
 * the Person and points its `worksFor` at this Organization, so both strings
 * must match there exactly. They are identifiers, not links -- the site itself
 * is served from www, which is why `url` differs from the Organization @id.
 */
export const ORGANIZATION_ID = "https://vivancedata.com/#organization";
export const PERSON_ID = "https://lscaturchio.xyz/#person";
const SITE = "https://www.vivancedata.com";

/** "From $2,500" -> 2500; "Custom" -> undefined. */
function startingPrice(text: string): number | undefined {
  const match = /^From \$([\d,]+)/.exec(text);
  return match ? Number(match[1].replace(/,/g, "")) : undefined;
}

// JSON-LD schema for the homepage.
//
// Keep the name and description here in step with the home page `metadata`.
// They drifted once already: the visible copy was rewritten for the blue-collar
// niche while this object kept "AI Solutions for Modern Businesses", so search
// engines carried on reading the old positioning out of the structured data
// after it had gone from the page. Structured data is not decoration -- it is
// the version Google quotes.
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "VivanceData",
      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icons/Logo.png`,
        width: 180,
        height: 60,
      },
      description:
        "VivanceData builds small, specific AI systems for construction, HVAC, logistics and manufacturing businesses: after-hours call handling and document intake, built on the client's own paperwork.",
      founder: { "@id": PERSON_ID },
      sameAs: ["https://github.com/Vivancedata"],
      // The tiers on the pricing band, priced only where the page states a figure.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "VivanceData services",
        itemListElement: pricingTiers.map((tier) => {
          const minPrice = startingPrice(tier.price.setup);
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: tier.name, description: tier.description },
            ...(minPrice === undefined
              ? {}
              : { priceSpecification: { "@type": "PriceSpecification", minPrice, priceCurrency: "USD" } }),
          };
        }),
      },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Lorenzo Scaturchio",
      url: "https://lscaturchio.xyz",
      sameAs: ["https://github.com/gr8monk3ys", "https://www.linkedin.com/in/lorenzo-scaturchio"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "VivanceData - AI for construction, HVAC, logistics and manufacturing",
      description: "After-hours calls answered and booked. Permits and delivery paperwork read instead of re-keyed.",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE}/#webpage`,
      url: SITE,
      name: "VivanceData - AI for construction, HVAC, logistics and manufacturing",
      description:
        "Small, specific AI systems for trades and field operations, proved on your own documents before you pay for a build.",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": ORGANIZATION_ID },
    },
  ],
};
