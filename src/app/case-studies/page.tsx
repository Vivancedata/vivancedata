import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Paragraph } from "@/components/common/Paragraph";
import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PipelineDiagram, type Pipeline } from "@/components/case-studies/PipelineDiagram";
import { caseStudies, deliveredProjects } from "@/constants/caseStudies";

// These illustrations depict the SHAPE of each system, never its results.
// They previously rendered invented metrics ("↑ 68% Alert Precision") that
// contradicted the composite-example disclaimer further down this page.
//
// The stage names here are load-bearing: they must be the same words the case
// study beside them uses. The logistics entry used to describe a proof-of-
// delivery pipeline ("Driver Photo → Match to Load → Billing") next to a case
// study about load exception triage -- the picture and the prose were about two
// different systems.
const PIPELINES: Record<string, Pipeline> = {
  Construction: {
    label: "// Submittal Intake",
    stages: [
      {
        name: "Emailed PDF",
        note: "Arrives in whatever format the sub sends it",
        actor: "Subcontractor",
        handoff: "the document",
      },
      {
        name: "Field Extraction",
        note: "Fields read off the document, not re-keyed",
        actor: "System",
        handoff: "a draft record",
      },
      {
        name: "Validation",
        note: "Checked against the project's own requirements",
        actor: "System",
        handoff: "record + mismatches",
      },
      {
        name: "Approval",
        note: "Reviews the staged record and what was flagged",
        actor: "Project engineer",
        handoff: "an approved record",
        human: true,
      },
      {
        name: "Project System",
        note: "Filed where the team already looks for it",
        actor: "System",
      },
    ],
  },
  Manufacturing: {
    label: "// Degradation Watch",
    stages: [
      {
        name: "Sensor Telemetry",
        note: "Vibration, temperature and load, already being recorded",
        actor: "Equipment",
        handoff: "a reading stream",
      },
      {
        name: "Anomaly Scoring",
        note: "Compared against the asset's own normal, not a global rule",
        actor: "System",
        handoff: "a drift score",
      },
      {
        name: "Threshold Check",
        note: "Scored against how far the asset is from a failure limit",
        actor: "System",
        handoff: "score + margin",
      },
      {
        name: "Triage",
        note: "Decides whether this warrants pulling the asset now",
        actor: "Maintenance planner",
        handoff: "a scheduled intervention",
        human: true,
      },
      {
        name: "Work Order",
        note: "Raised in the MES the team already plans from",
        actor: "System",
      },
    ],
  },
  "HVAC & Trades": {
    label: "// After-Hours Call Capture",
    stages: [
      {
        name: "Missed Call",
        note: "The 9pm call that used to reach voicemail",
        actor: "Caller",
        handoff: "the call, answered",
      },
      {
        name: "Transcribed Intake",
        note: "Fault, address and access in one fixed format",
        actor: "System",
        handoff: "a structured job",
      },
      {
        name: "Triaged Urgency",
        note: "Emergency tonight, or routine work that can wait",
        actor: "System",
        handoff: "a routing decision",
      },
      {
        name: "Escalation",
        note: "Paged only for the calls that can't wait",
        actor: "On-call tech",
        handoff: "a decision either way",
        human: true,
      },
      {
        name: "Booked or Escalated",
        note: "Every call logged, converted or not",
        actor: "System",
      },
    ],
  },
  "Logistics & Fleet": {
    label: "// Load Exception Triage",
    stages: [
      {
        name: "Load Status",
        note: "Every live load, measured against its plan",
        actor: "Telematics",
        handoff: "status vs plan",
      },
      {
        name: "Off-Plan Detection",
        note: "Late, short and mis-scanned loads raised early",
        actor: "System",
        handoff: "the exceptions",
      },
      {
        name: "Ranked by Impact",
        note: "Worst customer impact first, not newest first",
        actor: "System",
        handoff: "an ordered list",
      },
      {
        name: "Dispatch Works It",
        note: "Top of the board cleared before the phone rings",
        actor: "Dispatcher",
        handoff: "the calls made",
        human: true,
      },
      {
        name: "Dispatch Board",
        note: "Written back to the system dispatch already watches",
        actor: "System",
      },
    ],
  },
};

const CaseStudyIllustration = ({ industry }: { industry: string }) => {
  const pipeline = PIPELINES[industry];
  if (!pipeline) {
    // An engagement without a diagram used to render as an empty grey panel.
    // Say so rather than shipping a blank band next to the prose.
    console.error(`Case studies: no pipeline defined for industry "${industry}"`);
    return <div className="bg-muted h-full w-full" />;
  }
  return <PipelineDiagram pipeline={pipeline} />;
};

export const metadata: Metadata = {
  alternates: { canonical: "/case-studies" },
  title: "Delivered Work and Examples - VivanceData",
  description: "A website and bid intake delivered for AMCO Development, a general contractor, plus composite examples of how engagements in construction, the trades and logistics are scoped.",
  keywords: ["AI engagements", "AI implementation", "AI scoping", "AI delivery", "AI solutions", "machine learning projects"],
  openGraph: {
    title: "Delivered Work and Examples - VivanceData",
    description: "Composite examples of how AI work is scoped and delivered across document intake, call capture and dispatch exceptions.",
    type: "website",
    url: "https://www.vivancedata.com/case-studies",
    images: [
      {
        url: "https://www.vivancedata.com/images/banner.png",
        width: 2560,
        height: 1280,
        alt: "VivanceData example builds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delivered Work and Examples - VivanceData",
    description: "Composite examples of how AI work is scoped and delivered.",
    images: ["https://www.vivancedata.com/images/banner.png"],
  },
};


export default function CaseStudiesPage() {
  return (
    <Container>
      <div className="mb-12">
        <Heading className="mb-4 font-display text-serif-xl">Delivered work and examples</Heading>
        <Paragraph className="max-w-[62ch] text-body-lg">
          First, work that has shipped for a named client. Then four example engagements that show
          how a job gets scoped.
        </Paragraph>
      </div>

      <section aria-labelledby="delivered-heading" className="mb-24">
        <h2 id="delivered-heading" className="mb-8 font-display text-serif-lg">Delivered</h2>
        <div className="space-y-12">
          {deliveredProjects.map((project) => (
            <article
              key={project.id}
              className="grid grid-cols-1 gap-8 rounded-xl border border-rule p-6 md:grid-cols-2 md:gap-12 md:p-10"
            >
              <div>
                <div className="mb-4 inline-block rounded-pill border border-rule px-3 py-1 text-label uppercase text-mute">
                  {project.industry}
                </div>
                <h3 className="mb-2 font-display text-serif-md">{project.client}</h3>
                <p className="mb-4 font-display text-serif-sm">{project.title}</p>
                <p className="mb-6 text-muted-foreground">{project.summary}</p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Visit {project.url.replace(/^https?:\/\//, "")}
                </a>
              </div>
              <div>
                <h4 className="mb-2 font-display text-serif-sm">What was built</h4>
                <ul className="mb-8 list-disc list-inside space-y-1 text-muted-foreground">
                  {project.built.map((item) => (
                    <li key={`${project.id}-${item}`}>{item}</li>
                  ))}
                </ul>
                <figure className="border-l-2 border-brand pl-4">
                  <blockquote className="space-y-3 text-body-lg text-foreground">
                    {project.quote.paragraphs.map((paragraph, i, all) => (
                      <p key={paragraph}>
                        {i === 0 && "\u201C"}
                        {paragraph}
                        {i === all.length - 1 && "\u201D"}
                      </p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-2 text-body-sm text-muted-foreground">
                    {project.quote.name}, {project.quote.role}
                  </figcaption>
                </figure>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mb-16">
        <h2 className="mb-4 font-display text-serif-lg">Example engagements</h2>
        <Paragraph className="max-w-[62ch] text-body-lg">
          Four shapes of work written out end to end: what goes wrong, what gets built, and what
          changes once it runs. They show how a job gets scoped, not jobs already done.
        </Paragraph>
        <div className="mt-6 max-w-[72ch]">
          <div className="bg-warning/10 border border-warning rounded-md p-4 text-sm text-foreground">
            <p className="font-medium">Note: the four examples below are composites, not delivered engagements. No client is named in them and no outcome is quantified, because none of this has been measured with a client who agreed to publish it.</p>
          </div>
        </div>
      </div>

      <div className="space-y-24">
        {caseStudies.map((study, index) => (
          <div 
            key={study.id}
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12`}
          >
            {/* self-center: the diagram is a fixed-height card, so stretching
                it to the prose column's height just padded it with white. */}
            <div className="w-full md:w-1/2 md:self-center">
              <div className="relative overflow-hidden rounded-xl">
                <CaseStudyIllustration industry={study.industry} />
              </div>
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <div className="mb-4 inline-block rounded-pill border border-rule px-3 py-1 text-label uppercase text-mute">
                {study.industry}
              </div>
              <h3 className="mb-4 font-display text-serif-lg">{study.title}</h3>
              
              <div className="mb-4">
                <h4 className="mb-2 font-display text-serif-sm">Challenge</h4>
                <p className="text-muted-foreground">{study.challenge}</p>
              </div>
              
              <div className="mb-4">
                <h4 className="mb-2 font-display text-serif-sm">Solution</h4>
                <p className="text-muted-foreground">{study.solution}</p>
              </div>
              
              <div className="mb-6">
                <h4 className="mb-2 font-display text-serif-sm">Results</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {study.results.map((result) => (
                    <li key={`${study.id}-${result}`}>{result}</li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-24 border-t border-rule pt-2xl">
        <h2 className="mb-4 font-display text-serif-lg">Recognize one of these?</h2>
        <p className="mb-8 max-w-[62ch] text-body-lg">
          If one of them looks like your week, tell me which. I&apos;ll tell you what it would take,
          or that it isn&apos;t worth doing yet.
        </p>
        <Button asChild size="lg" >
          <Link href="/contact">Book a call</Link>
        </Button>
      </div>
    </Container>
  );
}
