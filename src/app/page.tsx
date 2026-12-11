import Welcome from "@/components/home/Welcome";
import ClientLogos from "@/components/home/ClientLogos";
import DemoVideo from "@/components/home/DemoVideo";
import NightLog from "@/components/home/NightLog";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import { DemoBooking } from "@/components/home/DemoBooking";
import { Metadata } from "next";
import { homeJsonLd } from "@/lib/structuredData";

// Search and social copy tracks the hero. A contractor searching for this does
// not type "intelligent automation" -- they type the trade and the problem, so
// the title and keywords name both rather than the category.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "VivanceData - AI for construction, HVAC, logistics and manufacturing",
  description: "Small, specific AI systems for trades and field operations: after-hours calls answered and booked, permits and delivery paperwork read instead of re-keyed. Built on your own documents, and yours to keep.",
  keywords: ["AI for contractors", "HVAC after-hours call answering", "construction document automation", "permit data extraction", "proof of delivery automation", "AI consulting for trades", "field operations automation"],
  openGraph: {
    title: "VivanceData - AI for construction, HVAC, logistics and manufacturing",
    description: "After-hours calls answered and booked. Permits and delivery paperwork read instead of re-keyed. Built on your own documents.",
    type: "website",
    url: "https://www.vivancedata.com",
    images: [
      {
        url: "https://www.vivancedata.com/images/banner.png",
        width: 2560,
        height: 1280,
        alt: "VivanceData AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VivanceData - AI for construction, HVAC, logistics and manufacturing",
    description: "After-hours calls answered and booked. Paperwork read instead of re-keyed.",
    images: ["https://www.vivancedata.com/images/banner.png"],
  },
};

/*
 * Six bands and a footer, in the order a buyer needs them: what the problem is,
 * proof that anything works at all, whether it is their trade, how the work
 * runs, what it costs, and how to start.
 *
 * The night log sits second, directly under the hero, because it is the only
 * evidence on this site a visitor can check without talking to anyone and the
 * hero has already named the four trades — so "is this real" is a better second
 * question here than "is this for me". It absorbed the four promise tiles and
 * the demo panel that used to sit inside the hero. The page used to run fourteen -- 18,915px at 1440 and 38,697px at 390,
 * with fourteen CTAs and three consecutive closing asks, which put the booking
 * form at roughly the thirty-seventh screen on a phone. What went made the
 * generic AI-agency case the hero above it contradicts: Overview, TrustSection,
 * Integrations' twenty vendor logos, the "Success Stories" band, Team, Blog, an
 * FAQ, a second contact form and a third closing CTA.
 *
 * There is exactly one ask on this page now, and it is DemoBooking.
 *
 * The narrated demo video sits between the hero and the night log: it is the
 * same pitch in the founder's own voice, for the visitor who would rather
 * watch 47 seconds than read the page.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <script
        id="homepage-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
      <Welcome />
      <DemoVideo />
      <NightLog />
      <ClientLogos />
      <Process />
      <Pricing />
      <DemoBooking />
    </div>
  );
}
