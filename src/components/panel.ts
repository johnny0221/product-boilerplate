import type { ComponentProps, ReactNode } from "react";

export const panel = "rounded-card border border-divider bg-surface";
export type PanelProps = Omit<ComponentProps<"div">, "title"> & { title: ReactNode };
