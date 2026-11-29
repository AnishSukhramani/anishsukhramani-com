import { cn } from "@/lib/utils";

export type RemoteRule = {
  title: string;
  description: string;
};

const DEFAULT_INTRO =
  "These are the working habits I bring to distributed collaboration.";

const DEFAULT_RULES: readonly RemoteRule[] = [
  {
    title: "Clear communication",
    description:
      "I prefer concise, written communication that gives the team enough context to make decisions. My updates generally focus on progress, upcoming work, technical risks, and anything requiring input from someone else. I raise blockers early rather than allowing uncertainty to accumulate.",
  },
  {
    title: "Independent problem-solving",
    description:
      "I'm comfortable working with incomplete specifications, investigating unfamiliar codebases, researching potential solutions, and proposing a path forward. I don't expect every engineering problem to arrive as a perfectly defined ticket. At the same time, I recognize when a decision requires business context, domain expertise, or input from another engineer.",
  },
  {
    title: "Engineering accountability",
    description:
      "If a change introduces a regression, I believe the priority should be understanding and addressing the problem rather than defending the original decision. I value constructive code reviews, transparent discussions about mistakes, and documentation that helps prevent the same issue from recurring.",
  },
  {
    title: "Respect for your time and resources",
    description:
      "I consider implementation complexity, infrastructure costs, third-party dependencies, ongoing maintenance, and the potential operational burden of a solution. Sometimes the right answer is a smaller change rather than a larger system. I don't believe adding more technology, more agents, or more infrastructure automatically creates more business value.",
  },
  {
    title: "Collaboration without ego",
    description:
      "I enjoy working with engineers who challenge my assumptions and bring perspectives I haven't considered. I'm comfortable taking ownership of a problem, but equally comfortable receiving feedback, following established conventions, and changing direction when the evidence supports a better approach.",
  },
] as const;

type RulesEngagementGridProps = {
  className?: string;
  title?: string;
  intro?: string;
  rules?: readonly RemoteRule[];
};

export function RulesEngagementGrid({
  className,
  title = "What you can expect from me",
  intro = DEFAULT_INTRO,
  rules = DEFAULT_RULES,
}: RulesEngagementGridProps) {
  return (
    <section className={cn(className)}>
      <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-4 max-w-[65ch] text-prose leading-relaxed text-muted-foreground">
        {intro}
      </p>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {rules.map((rule) => (
          <div key={rule.title} className="min-w-0">
            <p className="font-semibold text-foreground">{rule.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {rule.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
