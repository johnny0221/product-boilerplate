"use client";

import { type ReactNode } from "react";
import { tv } from "tailwind-variants";

export const control = tv({
  base: "min-h-control w-full min-w-0 rounded-control border border-muted bg-surface px-3 py-2 text-start text-base placeholder:text-muted focus:border-focus data-popup-open:border-focus aria-invalid:border-error disabled:opacity-60",
});
export type FieldProps = { label: string; error?: string; id?: string; "data-testid"?: string };
export function Field({ id, label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <label className="text-sm font-extrabold" id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className="text-sm" role="alert" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
