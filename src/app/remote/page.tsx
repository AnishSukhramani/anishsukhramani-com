import type { Metadata } from "next";
import {
  PhaseTimeline,
  RulesEngagementGrid,
  SecureCallout,
  SummaryText,
} from "@/components/remote";
import { absolutePublicUrl } from "@/lib/seo/public-url";
import { DEFAULT_SOCIAL_IMAGE_URL, formatSeoPageTitle } from "@/lib/seo/seo";

const canonical = absolutePublicUrl("/remote");

const description =
  "India-based Applied AI and Software Engineer working remotely with Silicon Valley teams. Asynchronous collaboration, applied AI, automation, and production reliability.";

export const metadata: Metadata = {
  title: "Remote by location. Connected by ownership.",
  description,
  alternates: { canonical },
  openGraph: {
    title: formatSeoPageTitle("Remote by location. Connected by ownership."),
    description,
    url: canonical,
    images: [{ url: DEFAULT_SOCIAL_IMAGE_URL }],
  },
  twitter: {
    card: "summary_large_image",
    title: formatSeoPageTitle("Remote by location. Connected by ownership."),
    description,
    images: [DEFAULT_SOCIAL_IMAGE_URL],
  },
};

const WAYS_TO_WORK = [
  {
    title: "Join your engineering team",
    description:
      "I'm open to long-term, fully remote roles with startups and product teams working on applied AI, agent infrastructure, backend systems, developer tooling, and AI-powered products. I'm particularly interested in environments where engineers have meaningful ownership, opportunities to solve ambiguous problems, and the ability to learn from experienced colleagues.",
  },
  {
    title: "Build an AI product or MVP",
    description:
      "If you're exploring a new product idea, I can help translate requirements into a working application — from identifying the right technical approach to implementing the underlying workflows, integrations, backend services, and user interfaces. I prefer building around a clearly defined problem and measurable objectives rather than adding AI functionality for its own sake.",
  },
  {
    title: "Improve an existing AI system",
    description:
      "If you already have an AI product but are encountering unreliable behavior, inconsistent results, difficult-to-diagnose failures, or growing complexity, I can help investigate the system and work toward targeted improvements. This is particularly relevant to conversational agents, evaluation infrastructure, tool integrations, and existing AI-powered applications.",
  },
  {
    title: "Automate business workflows",
    description:
      "I can help build custom tools and integrations for repetitive business processes, including information gathering, lead management, internal research, reporting, and operational workflows. My focus is on automation that solves a specific operational problem and fits into the way your business already works.",
  },
  {
    title: "Develop internal tools and agent harnesses",
    description:
      "I'm also interested in building tools that help engineering and business teams work more effectively with AI, including custom agent workflows, developer tooling, evaluation systems, and structured coding-agent environments.",
  },
] as const;

export default function RemotePage() {
  return (
    <div className="mx-auto min-w-0 w-full max-w-6xl px-4 py-16 sm:px-8">
      <div className="mx-auto w-full min-w-0 max-w-[65ch] text-justify [&_p]:text-justify [&_li]:text-justify [&_h1]:text-left [&_h2]:text-left [&_h3]:text-left">
        <h1 className="sr-only">Remote by location. Connected by ownership.</h1>

        <div className="space-y-16 md:space-y-20">
          <div className="space-y-6">
            <SummaryText>
              I&apos;m an India-based Applied AI and Software Engineer with
              professional experience working remotely for a Silicon Valley
              healthcare AI startup.
            </SummaryText>

            <div className="space-y-4 text-prose leading-relaxed text-muted-foreground">
              <p>
                I work with distributed teams to build AI products, develop
                software, automate business processes, and improve existing
                systems.
              </p>
              <p>
                I believe successful remote collaboration comes down to trust,
                communication, accountability, and the ability to make meaningful
                progress without requiring constant supervision.
              </p>
              <p>
                My goal is to make working across geographical boundaries feel
                straightforward, whether I&apos;m joining your engineering team or
                helping you deliver a specific project.
              </p>
            </div>

            <div className="space-y-2 text-prose leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-medium text-foreground">Location:</strong>{" "}
                India · IST (UTC+5:30)
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Work arrangements:
                </strong>{" "}
                Fully remote employment and independent contract projects.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Collaboration:
                </strong>{" "}
                Asynchronous development with scheduled time-zone overlap.
              </p>
              <p>
                <strong className="font-medium text-foreground">Focus:</strong>{" "}
                Applied AI, agent systems, software engineering, automation, and
                production reliability.
              </p>
            </div>
          </div>

          <PhaseTimeline />

          <section>
            <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
              Working across time zones
            </h2>
            <div className="mt-4 space-y-4 max-w-[65ch] text-prose leading-relaxed text-muted-foreground">
              <p>
                I&apos;m based in India and have experience collaborating with
                US-based teams across substantial time-zone differences.
              </p>
              <p>
                I prefer agreeing on a predictable window of overlapping working
                hours for discussions, reviews, planning, and decisions, while
                using asynchronous communication for most day-to-day engineering
                work.
              </p>
              <p>
                For Pacific Coast teams, this can involve coordinating during my
                evening and your morning, followed by independent development
                outside those shared hours.
              </p>
              <p>
                The time-zone difference can be an advantage when work is properly
                coordinated. Progress doesn&apos;t always need to stop when one
                part of the team finishes its day.
              </p>
              <p>
                However, I don&apos;t believe effective remote work should depend
                on permanent overnight schedules or constant availability.
                Sustainable working arrangements are important for consistent,
                high-quality engineering.
              </p>
            </div>
          </section>

          <RulesEngagementGrid />
          <SecureCallout />

          <RulesEngagementGrid
            title="Ways we can work together"
            intro="Depending on what you need, these are the engagement shapes I work best in."
            rules={WAYS_TO_WORK}
          />

          <section>
            <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
              For independent projects
            </h2>
            <div className="mt-4 space-y-4 max-w-[65ch] text-prose leading-relaxed text-muted-foreground">
              <p>I prefer establishing a clear scope before beginning an engagement.</p>
              <p>
                That means agreeing on the expected deliverables, technical
                requirements, dependencies, milestones, acceptance criteria, and
                what falls outside the initial scope.
              </p>
              <p>
                For larger or uncertain projects, an initial discovery and
                technical assessment can help determine what is feasible before
                committing to a full implementation.
              </p>
              <p>
                You&apos;ll know what I&apos;m working on, what has been completed,
                and what requires further attention.
              </p>
              <p>
                I work as an individual engineer, and project availability,
                timelines, and ongoing support are agreed upon before an
                engagement begins.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
              A good working relationship starts with a conversation.
            </h2>
            <div className="mt-4 space-y-4 max-w-[65ch] text-prose leading-relaxed text-muted-foreground">
              <p>You don&apos;t need to arrive with a complete technical specification.</p>
              <p>
                Tell me about the product you&apos;re building, the problem
                you&apos;re facing, or the workflow you want to improve. We can
                discuss what makes sense, what doesn&apos;t, and whether I&apos;m
                the right person to help.
              </p>
              <p>
                Whether you&apos;re hiring for your engineering team or looking for
                someone to take ownership of a specific technical problem,
                I&apos;d be happy to connect.
              </p>
              <p>
                <a
                  className="text-foreground/90 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                  href="/connect"
                >
                  Reach out if you&apos;d like to work together
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
