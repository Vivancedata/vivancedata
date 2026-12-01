export type IconType = "database" | "brain" | "shield-check" | "message-square";

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  iconType: IconType;
}

// Illustrative engagements, not delivered ones. The `client` field never names a
// company and `results` stay qualitative — no number goes in here without a named
// client who has agreed to publish it.
export const caseStudies: CaseStudy[] = [
  {
    id: "construction-documents",
    title: "Submittal and RFI Intake",
    client: "Illustrative General Contractor",
    industry: "Construction",
    challenge: "Submittals and RFIs arrived as emailed PDFs in no consistent format, and a project engineer was re-keying them into the project system by hand.",
    solution: "Built an intake workflow that extracts the fields from each document, checks them against the project's own requirements, and stages the record for a human to approve.",
    results: [
      "Re-keying replaced by review",
      "Consistent capture regardless of subcontractor format",
      "Mismatches against the spec surfaced at intake",
      "Records land in the existing project system"
    ],
    technologies: ["Document Intelligence", "Optical Character Recognition", "Workflow Automation", "Cloud Computing"],
    iconType: "database",
  },
  {
    id: "trades-call-capture",
    title: "After-Hours Call Capture",
    client: "Illustrative Residential HVAC Contractor",
    industry: "HVAC & Trades",
    challenge: "Calls placed after the office closed went to voicemail, and by morning the customer had usually booked whoever answered first.",
    solution: "Answered the out-of-hours calls, recorded the fault and access details in a fixed format, booked routine work, and paged the on-call technician for genuine emergencies.",
    results: [
      "Overnight calls answered rather than queued",
      "Job details captured in one consistent format",
      "Emergencies escalated, routine work booked",
      "Every call logged whether or not it converted"
    ],
    technologies: ["Speech Recognition", "Natural Language Understanding", "Scheduling Integration", "Telephony APIs"],
    iconType: "message-square",
  },
  {
    id: "logistics-exceptions",
    title: "Exception Surfacing for Dispatch",
    client: "Illustrative Regional Carrier",
    industry: "Logistics & Fleet",
    challenge: "Late, short-delivered and mis-scanned loads were found when the customer phoned, because nobody was watching the board for the ones drifting off plan.",
    solution: "Monitored load status against plan, raised the loads that had gone off track, ranked them by customer impact, and wrote them to the dispatch board the team already watched.",
    results: [
      "Problem loads raised before the customer call",
      "Ranked so dispatch works the worst ones first",
      "Visible in the system dispatch already uses",
      "Fewer exceptions discovered after the fact"
    ],
    technologies: ["Anomaly Detection", "Event Stream Processing", "TMS Integration", "Real-time Alerting"],
    iconType: "shield-check",
  },
  {
    id: "manufacturing-maintenance",
    title: "Maintenance Before the Breakdown",
    client: "Illustrative Industrial Manufacturer",
    industry: "Manufacturing",
    challenge: "Maintenance happened when something stopped. A bearing that had been getting louder for two weeks took the line down mid-shift, and afterwards nobody could say whether the warning had been there to see.",
    solution: "Scored the sensor data the machines already produce for the drift that runs ahead of a failure, and put the affected asset on the maintenance schedule while the part could still be ordered rather than couriered.",
    results: [
      "Wear raised while the line is still running",
      "Maintenance scheduled against a signal instead of a stoppage",
      "Parts ordered in normal time rather than expedited",
      "A record of what the machine was doing before it went down"
    ],
    technologies: ["Time Series Analysis", "Anomaly Detection", "Sensor Telemetry", "MES Integration"],
    iconType: "brain",
  }
];

export interface DeliveredProject {
  id: string;
  client: string;
  url: string;
  industry: string;
  title: string;
  summary: string;
  built: string[];
  quote: {
    text: string;
    name: string;
    role: string;
  };
}

// Delivered work, named with the client's permission. This is the bar the
// illustrative list above does not meet: a real client who agreed to be named.
// AMCO's owner agreed by phone to be listed as a client and quoted (recorded by
// Lorenzo, 2026-11-24). The quote is the owner's own written words about the live site,
// from the owner's 2026-11-23 email, with only punctuation and a stray word tidied.
// `built` lists what was delivered and invoiced; no figure goes in here without
// the client agreeing to publish it.
export const deliveredProjects: DeliveredProject[] = [
  {
    id: "amco-development-website",
    client: "AMCO Development",
    url: "https://amcodevco.com",
    industry: "Construction",
    title: "Website and bid intake for a general contractor",
    summary:
      "AMCO Development is a woman-owned general contractor in Irvine, California. I built its website from its capability statement, so the license, certifications and trades an owner checks before inviting a bid are all in one place, with a way to request a bid and for subcontractors to prequalify.",
    built: [
      "A website built from AMCO's capability statement, in its original colors",
      "License, certifications and NAICS, CAGE and UEI codes in one section",
      "The markets AMCO builds for",
      "A Request a Bid form that feeds AMCO's Jobber account",
      "A prequalification page for subcontractors",
      "Hosting and domain setup",
    ],
    quote: {
      text: "I think what we have uploaded right now is good. It has the original AMCO colors and just what we need to give us credibility.",
      name: "Angela Ornelas",
      role: "Owner, AMCO Development",
    },
  },
];
