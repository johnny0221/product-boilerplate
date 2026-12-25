import type { ComponentProps } from "react";

export type Options = {
  options: readonly { label: string; value: string; disabled?: boolean }[];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  onBlur?: () => void;
};
export type BinaryProps = Omit<ComponentProps<"input">, "type" | "children"> & { label: string };
export const choice =
  "flex min-h-control w-fit items-center gap-2 text-sm has-disabled:opacity-60 has-enabled:cursor-pointer";
export const indicator =
  "shrink-0 border border-muted peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus";
