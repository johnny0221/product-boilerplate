"use client";

import { cn } from "@/lib/cn";
import { type BinaryProps, choice, indicator } from "../choices";

export function Toggle({
  label,
  className,
  checked,
  ...props
}: Omit<BinaryProps, "defaultChecked"> & { checked: boolean }) {
  return (
    <label className={cn(choice, "relative", className)}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        checked={checked}
        aria-checked={checked}
        className="peer absolute inset-0 size-full cursor-pointer opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          indicator,
          "flex h-6 w-11 items-center rounded-pill bg-raised after:size-6 after:rounded-pill after:border after:border-muted after:bg-thumb after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5",
        )}
      />
      {label}
    </label>
  );
}
