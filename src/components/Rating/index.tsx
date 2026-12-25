"use client";

import { useId } from "react";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { cn } from "@/lib/cn";

export function Rating({
  label,
  value,
  onValueChange,
  name,
  disabled,
  onBlur,
  starLabel = (n) => `${n} of 5`,
  ...props
}: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  starLabel?: (n: number) => string;
  name?: string;
  disabled?: boolean;
  onBlur?: () => void;
  "data-testid"?: string;
}) {
  const uid = useId();
  return (
    <fieldset disabled={disabled} className="min-w-0" {...props}>
      <legend className="text-sm font-extrabold">{label}</legend>
      <div className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {[1, 2, 3, 4, 5].map((n) => (
          <label
            key={n}
            className="relative grid size-8 cursor-pointer place-items-center rounded-choice has-focus-visible:outline-2 has-focus-visible:outline-focus has-disabled:opacity-60"
          >
            <input
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              type="radio"
              name={name ?? uid}
              aria-label={starLabel(n)}
              value={n}
              checked={value === n}
              onBlur={onBlur}
              onChange={() => onValueChange(n)}
            />
            <StarIcon
              aria-hidden
              weight={n <= value ? "fill" : "regular"}
              className={cn("pointer-events-none size-icon-control", n <= value && "text-primary")}
            />
          </label>
        ))}
        <span aria-hidden>{value} / 5</span>
      </div>
    </fieldset>
  );
}
