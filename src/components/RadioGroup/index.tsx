"use client";

import { useId } from "react";
import { tv } from "tailwind-variants";
import { type Options, choice } from "../choices";

const radioLayout = tv({
  variants: {
    orientation: {
      horizontal: "clear-both flex flex-wrap gap-x-grid",
      vertical: "clear-both grid",
    },
  },
  defaultVariants: { orientation: "vertical" },
});
export function RadioGroup({
  label,
  options,
  value,
  onValueChange,
  name,
  required,
  disabled,
  onBlur,
  orientation,
  ...props
}: Options & { label: string; orientation?: "horizontal" | "vertical"; "data-testid"?: string }) {
  const uid = useId();
  return (
    <fieldset className="min-w-0 rounded-card bg-surface px-3 py-2" disabled={disabled} {...props}>
      <legend className="float-left w-full text-sm font-extrabold">{label}</legend>
      <div className={radioLayout({ orientation })}>
        {options.map((o) => (
          <label key={o.value} className={choice}>
            <input
              type="radio"
              className="size-icon-control accent-focus"
              name={name ?? uid}
              value={o.value}
              required={required}
              disabled={o.disabled}
              checked={value === o.value}
              onBlur={onBlur}
              onChange={() => onValueChange(o.value)}
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
