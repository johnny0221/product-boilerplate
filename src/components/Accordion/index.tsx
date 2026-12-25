import type { ComponentProps, ReactNode } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { cn } from "@/lib/cn";
import { panel } from "../panel";

export function Accordion({
  summary,
  children,
  className,
  ...props
}: ComponentProps<"details"> & { summary: ReactNode }) {
  return (
    <details className={cn(panel, "group", className)} {...props}>
      <summary className="flex min-h-control list-none items-center justify-between gap-2.5 rounded-card px-3.5 font-extrabold [&::-webkit-details-marker]:hidden">
        {summary}
        <CaretDownIcon
          aria-hidden
          className="size-icon-control shrink-0 transition group-open:rotate-180"
        />
      </summary>
      <div className="border-t border-divider p-3.5 text-sm text-muted">{children}</div>
    </details>
  );
}
