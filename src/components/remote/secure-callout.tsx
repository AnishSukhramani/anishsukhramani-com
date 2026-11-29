import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

type SecureCalloutProps = {
  className?: string;
};

export function SecureCallout({ className }: SecureCalloutProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-zinc-200/50 bg-zinc-50/50 p-8 shadow-sm backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/50",
        className
      )}
    >
      <Shield
        className="mb-6 size-5 shrink-0 text-zinc-500 dark:text-zinc-500"
        aria-hidden
      />
      <h2 className="font-heading text-section font-semibold tracking-tight text-foreground">
        Security, privacy, and responsible AI development
      </h2>
      <p className="mt-4 text-prose font-medium leading-relaxed text-foreground">
        Working in healthcare technology has made me particularly aware of the
        responsibilities involved in handling sensitive information and operating
        customer-facing systems.
      </p>
      <p className="mt-4 text-prose leading-relaxed text-muted-foreground">
        I treat access to a client&apos;s infrastructure, source code, credentials,
        and business data as a responsibility that must be earned and respected.
      </p>
      <p className="mt-4 text-prose leading-relaxed text-muted-foreground">
        My approach includes working within approved access boundaries, minimizing
        unnecessary permissions, protecting sensitive information, and respecting
        organizational security and data-handling policies.
      </p>
      <p className="mt-4 text-prose leading-relaxed text-muted-foreground">
        When using AI-assisted development tools, I consider what information those
        tools are permitted to access and which data must remain within approved
        environments.
      </p>
      <p className="mt-4 text-prose leading-relaxed text-muted-foreground">
        I also recognize that security and regulatory compliance are
        organization-wide responsibilities that require appropriate controls,
        review, and validation.
      </p>
      <p className="mt-4 text-prose leading-relaxed text-muted-foreground">
        I won&apos;t make promises about compliance or security that cannot be
        substantiated.
      </p>
    </section>
  );
}
