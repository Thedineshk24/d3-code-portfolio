import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight",
  {
    variants: {
      variant: {
        neutral:
          "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)]",
        accent:
          "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]",
        live:
          "border-emerald-500/30 bg-[var(--signal-live-soft)] text-[var(--signal-live)]",
        outline:
          "border-[var(--border-strong)] bg-transparent text-[var(--text)]",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
