import type { ComponentProps } from "react";
import { tv } from "tailwind-variants";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { cn } from "@/lib/cn";

const marker = tv({
  base: "grid size-7 shrink-0 place-items-center rounded-pill text-sm font-extrabold",
  variants: {
    state: {
      complete: "bg-secondary text-on-primary",
      current: "bg-primary text-on-primary",
      pending: "bg-raised text-muted",
    },
  },
});
export function Stepper({
  steps,
  current,
  className,
  ...props
}: ComponentProps<"ol"> & { steps: readonly string[]; current: number }) {
  return (
    <ol className={cn("flex flex-wrap gap-2 text-sm font-semibold", className)} {...props}>
      {steps.map((step, i) => {
        const state = i < current ? "complete" : i === current ? "current" : "pending";
        return (
          <li
            key={step}
            aria-current={state === "current" ? "step" : undefined}
            className="flex min-h-10 items-center gap-1.5 aria-[current=step]:font-extrabold not-last:after:ms-1 not-last:after:h-px not-last:after:w-4 not-last:after:bg-muted"
          >
            <span aria-hidden className={marker({ state })}>
              {state === "complete" ? <CheckIcon className="size-icon-control" /> : i + 1}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}
