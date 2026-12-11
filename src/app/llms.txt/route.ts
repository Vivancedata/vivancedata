import { pricingTiers } from "@/constants/pricing";

export const dynamic = "force-static";

const SITE = "https://www.vivancedata.com";

/**
 * /llms.txt (https://llmstxt.org): what VivanceData is, who it is for and what
 * it costs, in Markdown an assistant can read in one fetch. Every line is copy
 * the site already publishes; the prices come from the same constants as the
 * pricing band, so the two cannot disagree.
 */
function llmsTxt(): string {
  const tiers = pricingTiers.map(
    (tier) => `- ${tier.name}: ${tier.price.setup}, ${tier.price.ongoing}. ${tier.description}`,
  );

  return [
    "# VivanceData",
    "",
    "> A founder-led AI practice that builds small, specific systems for construction, HVAC, logistics and manufacturing businesses: after-hours calls answered and booked, permits and delivery paperwork read instead of re-keyed.",
    "",
    "One workflow at a time, proved on the client's own documents before they pay for a build. Code, prompts and credentials transfer to the client on delivery; keep VivanceData on to run it, or run it yourself.",
    "",
    "## Who it is for",
    "",
    "Trade and industrial businesses: construction, HVAC and the service trades, logistics and fleet operations, and manufacturing.",
    "",
    "## Services",
    "",
    `- [AI services](${SITE}/services): document intake, private question-answering over your own files, and workflow automation. Scoped, built on your documents, and run afterwards.`,
    `- [Generative AI](${SITE}/services/generative-ai): language models put to work on your own material: reading the documents that arrive as PDFs, answering the phone after hours, drafting the routine writing.`,
    `- [AI strategy consulting](${SITE}/services/consulting): deciding what to automate first, what to leave alone, and what each option costs to build and to run, before anyone writes code.`,
    `- [Training and workshops](${SITE}/services/training): for the people who will run these systems day to day.`,
    `- [Industries](${SITE}/industries): construction, HVAC and the trades, logistics, manufacturing.`,
    "",
    `## Pricing ([details](${SITE}/pricing))`,
    "",
    ...tiers,
    "",
    "Every figure is a starting point, not a quote; you get a fixed price in writing before anything begins.",
    "",
    "## Free tools",
    "",
    `- [Missed-call cost calculator](${SITE}/tools/missed-calls)`,
    `- [AI ROI calculator](${SITE}/tools/roi-calculator)`,
    `- [AI readiness assessment](${SITE}/tools/ai-readiness)`,
    `- [AI use cases](${SITE}/tools/use-cases)`,
    "",
    "## About",
    "",
    `- [About](${SITE}/about)`,
    `- [Blog](${SITE}/blog)`,
    `- [Book a call](${SITE}/contact)`,
    "",
    "Founded and run by Lorenzo Scaturchio (https://lscaturchio.xyz).",
    "",
  ].join("\n");
}

export function GET(): Response {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
