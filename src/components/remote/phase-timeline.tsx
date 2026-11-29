import { cn } from "@/lib/utils";

const INTRO =
  "I value autonomy, but I don't confuse working independently with working in isolation. My preferred workflow combines collaborative decision-making with uninterrupted periods of focused execution. I want the people I work with to have visibility into what I'm doing, why I'm doing it, and where their input is needed.";

const PHASES = [
  {
    meta: "01 — UNDERSTAND",
    title: "Alignment before implementation.",
    body: [
      "Before starting a project or making a significant change, I try to establish a clear understanding of the problem, the business requirements, the existing system, and the expected outcome.",
      "When working with an existing codebase, I spend time understanding its architecture, conventions, dependencies, and constraints before proposing changes.",
      "If requirements are incomplete, I work through the uncertainty, identify assumptions, and raise the questions that materially affect the solution.",
      "I'd rather identify a misunderstanding early than discover it after several days of development.",
    ],
  },
  {
    meta: "02 — BUILD",
    title: "Independent execution with visible progress.",
    body: [
      "Once the direction is established, I prefer taking ownership of the implementation and making meaningful progress without requiring continuous oversight.",
      "I break larger problems into manageable stages, document important decisions, and keep changes reviewable.",
      "I use AI-assisted engineering workflows extensively, including coding agents, custom harnesses, specialized review workflows, and automated checks. These help me explore alternatives and accelerate implementation while retaining responsibility for the resulting code.",
      "When I encounter an unexpected constraint or discover a better approach, I communicate it rather than silently changing the scope of the project.",
    ],
  },
  {
    meta: "03 — VERIFY",
    title: "Working once is not the same as working reliably.",
    body: [
      "My experience maintaining production AI systems has made testing and verification an important part of how I approach development.",
      "Depending on the project, this may involve automated tests, integration testing, synthetic scenarios, regression checks, log analysis, or manual verification of critical user journeys.",
      "For AI applications, I also pay attention to inconsistent model behavior, unexpected tool calls, context loss, failure handling, and the actual outcome of an agent's actions.",
      "I want to understand not only whether the intended workflow succeeds, but also how the system behaves when something goes wrong.",
    ],
  },
  {
    meta: "04 — DELIVER",
    title: "Software should be maintainable beyond its original author.",
    body: [
      "I aim to deliver work that fits naturally into your existing engineering environment and can be understood by the people who maintain it.",
      "Where appropriate, this includes documentation, configuration instructions, test coverage, known limitations, deployment notes, and recommendations for future improvements.",
      "For production changes, I prefer controlled releases, monitoring, and clearly understood rollback options over unnecessary deployment risks.",
      "Delivery is not just about completing a task. It's about leaving behind something the team can confidently continue working with.",
    ],
  },
] as const;

type PhaseTimelineProps = {
  className?: string;
};

export function PhaseTimeline({ className }: PhaseTimelineProps) {
  return (
    <section className={cn(className)}>
      <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
        How I work
      </h2>
      <p className="mt-4 max-w-[65ch] text-prose leading-relaxed text-muted-foreground">
        {INTRO}
      </p>
      <div className="mt-10 border-l border-zinc-200 pl-6 ml-1 dark:border-zinc-800">
        <div className="flex flex-col gap-10">
          {PHASES.map((phase) => (
            <div key={phase.meta} className="min-w-0">
              <p className="font-mono text-xs tracking-widest text-zinc-500 dark:text-zinc-500">
                {phase.meta}
              </p>
              <h3 className="mt-3 font-heading text-subsection font-semibold tracking-tight text-foreground">
                {phase.title}
              </h3>
              <div className="mt-3 space-y-3 text-prose leading-relaxed text-muted-foreground">
                {phase.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
