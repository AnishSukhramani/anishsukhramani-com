import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/seo/json-ld";
import { absolutePublicUrl } from "@/lib/seo/public-url";
import { buildPersonJsonLd, formatSeoPageTitle } from "@/lib/seo/seo";

const canonical = absolutePublicUrl("/about");
const personJsonLd = buildPersonJsonLd();

const ABOUT_DESCRIPTION =
  "Applied AI and Software Engineer based in India, building AI agents, intelligent workflows, and software that solves real-world problems.";

export const metadata: Metadata = {
  title: formatSeoPageTitle("About"),
  description: ABOUT_DESCRIPTION,
  alternates: { canonical },
  openGraph: { url: canonical, description: ABOUT_DESCRIPTION },
};

const gallery = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <div className="fixed inset-x-0 top-0 z-30 hidden pt-[env(safe-area-inset-top,0px)] lg:block">
        <div className="relative bg-background">
          <div className="h-32" aria-hidden />
        </div>
      </div>
      <div className="mx-auto min-w-0 w-full max-w-6xl px-4 pb-16 pt-0 sm:px-8">
        <div className="mx-auto w-full min-w-0 max-w-[65ch] text-justify [&_p]:text-justify [&_li]:text-justify [&_h1]:text-left [&_h2]:text-left [&_h3]:text-left">
          <div className="hidden h-32 lg:block" aria-hidden />
          <header className="space-y-4">
            <h1 className="font-heading text-page font-semibold tracking-tight text-muted-foreground">
              About.
            </h1>
            <div className="space-y-4">
              <p className="text-prose leading-relaxed text-foreground/90">
                I&apos;m an Applied AI and Software Engineer based in India, building AI agents,
                intelligent workflows, and software that solves real-world problems.
              </p>
              <p className="text-prose leading-relaxed text-foreground/90">
                My professional experience has been at the intersection of backend engineering, applied
                AI, product development, and production reliability. I&apos;ve worked remotely at a{" "}
                <strong className="font-medium text-foreground">
                  Silicon Valley startup, building customer-facing products, maintaining production AI
                </strong>{" "}
                systems, investigating complex engineering problems, and developing internal tools that
                help engineering and business teams work more effectively.
              </p>
              <p className="text-prose leading-relaxed text-foreground/90">
                I&apos;m particularly interested in what happens after an AI application moves beyond
                the prototype stage. How do you make it reliable? How do you evaluate its behavior? How
                do you integrate it into existing business processes? And how do you continue improving
                it without breaking the things that already work?
              </p>
              <p className="text-prose leading-relaxed text-foreground/90">
                These are the kinds of problems I enjoy solving.
              </p>
              <p className="text-prose leading-relaxed text-foreground/90">
                I&apos;m open to fully remote engineering roles, early-stage startup opportunities, and
                independent contract projects with teams building meaningful products.
              </p>
            </div>
          </header>

          <section className="mt-14 grid gap-6 sm:grid-cols-3">
            {gallery.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/80 bg-muted"
              >
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </section>

          <section className="mt-16 space-y-6 text-prose leading-relaxed text-foreground/90">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              My journey at Silicon Valley
            </h2>
            <p>
              I joined{" "}
              <a
                className="text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://www.neuralityhealth.ai/"
              >
                Neurality Health AI
              </a>
              , a Silicon Valley-based healthcare AI startup, as a software engineering intern before
              transitioning into a full-time engineering role.
            </p>
            <p>
              Working at an early-stage startup has given me the opportunity to operate across
              different areas of a business rather than being confined to a single technical
              specialization.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Building internal tools and automating business operations
            </h3>
            <p>
              Some of my earliest responsibilities involved understanding operational bottlenecks and
              building software to address them.
            </p>
            <p>
              I independently developed a lead discovery and enrichment pipeline, alongside an
              internal CRM and outreach automation platform that supported contact management,
              multi-stage email campaigns, inbox synchronization, and reply tracking.
            </p>
            <p>
              This experience taught me to look beyond the immediate technical requirements of a
              project and understand the actual business problem it was intended to solve.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Building customer-facing products
            </h3>
            <p>
              As my responsibilities expanded into the core product, I worked on self-service
              customer onboarding, backend APIs, third-party scheduling integrations, practice
              configuration, and customer-facing interfaces.
            </p>
            <p>
              I also built a customizable, embeddable AI chatbot with real-time voice capabilities,
              allowing healthcare businesses to integrate conversational AI directly into their
              websites.
            </p>
            <p>
              Working across the frontend and backend helped me develop an appreciation for the
              entire product experience, not just the individual service or component I was
              responsible for.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Engineering AI systems in production
            </h3>
            <p>
              Much of my subsequent work has focused on the company&apos;s conversational AI
              infrastructure.
            </p>
            <p>
              I took primary ownership of the voice-AI pipeline during a period in which the
              platform grew from approximately 20,000 to 72,000 monthly patient calls across an
              expanding network of 200+ healthcare locations.
            </p>
            <p>
              Operating at this scale introduced me to a different class of engineering problems.
              Real users don&apos;t follow predictable conversation paths, external integrations fail,
              models behave inconsistently, and seemingly minor changes can introduce regressions
              elsewhere in the system.
            </p>
            <p>My responsibilities have included:</p>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-muted-foreground">
              <li>
                Designing and implementing improvements to conversational agent architecture,
                memory, and state management.
              </li>
              <li>
                Investigating production failures through call recordings, transcripts, logs, and
                diagnostic reports.
              </li>
              <li>
                Working on complex scheduling workflows, interruptions, contextual understanding,
                and human-agent handoffs.
              </li>
              <li>
                Integrating voice providers and improving the behavior of real-time conversational
                systems.
              </li>
              <li>Building the first version of an internal synthetic-call regression testing platform.</li>
              <li>
                Designing controlled release strategies using feature flags, monitoring, canary
                deployments, and rollback mechanisms.
              </li>
            </ul>
            <p>
              One of the projects I&apos;m particularly proud of involved investigating recurring
              conversational failures, identifying shared architectural problems, and leading the
              design of a thread-based multi-agent system.
            </p>
            <p>
              Rather than continuing to address individual symptoms through prompt changes, we
              separated conversational responsibilities from information capture and introduced
              structured state management to reduce redundant questioning and improve conversational
              continuity.
            </p>
            <p>
              That experience fundamentally shaped how I approach engineering: understand the
              problem before implementing the solution, investigate the underlying cause rather than
              repeatedly addressing symptoms, and treat reliability as part of the product itself.
            </p>

            <h2 className="font-heading mt-14 text-2xl font-semibold tracking-tight">
              How I think about engineering
            </h2>
            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Start with the problem, not the technology.
            </h3>
            <p>
              Before deciding whether something needs an AI agent, an automation pipeline, a new
              service, or simply a better existing workflow, I want to understand what we are trying
              to accomplish.
            </p>
            <p>
              Not every problem needs AI. Sometimes a deterministic solution is simpler, cheaper,
              and more reliable.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Ownership extends beyond writing code.
            </h3>
            <p>
              I enjoy understanding the broader context of what I&apos;m building, who uses it, why
              it matters, what could go wrong, and how we will know whether it works.
            </p>
            <p>
              Implementation is only one part of that process. Testing, documentation,
              observability, deployment, and maintenance deserve attention too.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Move quickly, but understand what you&apos;re changing.
            </h3>
            <p>
              I value the speed and experimentation that come with working at startups. At the same
              time, I&apos;ve experienced how quickly poorly understood changes can accumulate into
              technical debt.
            </p>
            <p>
              I prefer incremental, testable improvements, particularly when working with existing
              products and production systems.
            </p>

            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Use AI deliberately.
            </h3>
            <p>
              AI is an important part of both the products I build and my own engineering workflow.
            </p>
            <p>
              I use coding agents for research, implementation, debugging, experimentation, and
              review. I&apos;ve also developed custom harnesses that organize agent workflows around
              specifications, architectural constraints, documentation, testing, and verification.
            </p>
            <p>
              I see AI as a way to extend my engineering capabilities, not as a substitute for
              understanding the systems I&apos;m responsible for.
            </p>

            <h2 className="font-heading mt-14 text-2xl font-semibold tracking-tight">
              What I&apos;m building independently
            </h2>
            <h3 className="mt-4 font-heading text-subsection font-semibold tracking-tight text-foreground">
              Construct Zero
            </h3>
            <p>
              <a
                className="text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://github.com/AnishSukhramani/construct-zero"
              >
                Construct Zero
              </a>{" "}
              is my open-source exploration of AI agent infrastructure and harness engineering.
            </p>
            <p>
              It started with a relatively simple problem: enabling the Hermes agent framework to
              use the Cursor SDK for inference instead of relying on individual LLM API keys.
            </p>
            <p>
              Since then, I&apos;ve begun experimenting with shared project context, persistent
              memory, and collaboration between independent agents such as Hermes, Cursor, and
              Claude Code.
            </p>
            <p>
              My longer-term interest is in building tools that allow individuals and engineering
              teams to design their own agent harnesses, configure specialized agents, choose
              inference providers, and coordinate workflows around their specific requirements.
            </p>
            <p>
              The project is still evolving, and I enjoy using it as a space to explore ideas
              beyond my day-to-day professional work.
            </p>

            <h2 className="font-heading mt-14 text-2xl font-semibold tracking-tight">
              Areas I work in
            </h2>
            <p>
              <strong className="font-medium text-foreground">Applied AI &amp; Agents</strong>
            </p>
            <p>
              LLM-powered applications, conversational AI, multi-agent systems, tool integrations,
              context engineering, workflow orchestration, and business automation.
            </p>
            <p>
              <strong className="font-medium text-foreground">AI Evaluation &amp; Reliability</strong>
            </p>
            <p>
              Agent evaluations, synthetic testing, regression testing, observability, production
              debugging, failure analysis, and controlled releases.
            </p>
            <p>
              <strong className="font-medium text-foreground">Software &amp; Product Engineering</strong>
            </p>
            <p>
              Backend services, APIs, third-party integrations, customer-facing applications,
              internal tooling, and end-to-end product development.
            </p>
            <p>
              <strong className="font-medium text-foreground">
                Agent Infrastructure &amp; AI-native Development
              </strong>
            </p>
            <p>
              Coding-agent harnesses, shared agent context, inference integrations, developer
              tooling, and structured AI-assisted software development.
            </p>
            <p>
              My primary programming languages are Python and JavaScript. My professional work has
              involved Django-based backend services, React and Next.js applications, PostgreSQL,
              Docker, Google Cloud, and real-time AI technologies including LiveKit, Ultravox,
              Deepgram, Cartesia, and ElevenLabs.
            </p>
            <p>
              I&apos;m not particularly attached to a single framework or provider. I prefer
              choosing and learning technologies based on the problem at hand.
            </p>

            <h2 className="font-heading mt-14 text-2xl font-semibold tracking-tight">
              Beyond work
            </h2>
            <p>
              I&apos;m naturally curious and tend to spend a considerable amount of my free time
              exploring how things work.
            </p>
            <p>
              Outside of engineering, I have a growing interest in physics, research,
              entrepreneurship, and the broader relationship between technology and society.
            </p>
            <p>
              I enjoy building personal projects, experimenting with new ideas, and{" "}
              <a
                className="text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://anishsukhramani.com/blog"
              >
                writing about what I learn
              </a>
              . I also enjoy meeting people who think deeply about their work, whether through
              technical communities, seminars, or conversations that happen entirely by chance.
            </p>
            <p>
              And occasionally, there&apos;s nothing better than a good cup of coffee on a quiet
              evening.
            </p>

            <h2 className="font-heading mt-14 text-2xl font-semibold tracking-tight">
              Let&apos;s build something.
            </h2>
            <p>
              I&apos;m interested in working with people who are curious, ambitious, and serious
              about building useful products.
            </p>
            <p>
              Whether you&apos;re a founder looking for an engineer to join your team, a business
              exploring AI-powered automation, or an engineering team looking for help with an
              existing product, I&apos;m always open to a conversation.
            </p>
            <p>
              <a
                className="text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://anishsukhramani.com/remote"
              >
                Learn more about how I work remotely
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
