import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { panel, type PanelProps } from "../panel";

export function Card({
  title,
  children,
  actions,
  className,
  ...props
}: PanelProps & { actions?: ReactNode }) {
  return (
    <div className={cn(panel, "grid min-w-0 gap-3 p-card", className)} {...props}>
      <div className="font-heading text-xl font-extrabold">{title}</div>
      {children}
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
