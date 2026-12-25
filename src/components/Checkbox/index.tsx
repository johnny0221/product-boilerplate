"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { cn } from "@/lib/cn";
import { type BinaryProps, choice, indicator } from "../choices";

export function Checkbox({
  label,
  mixed = false,
  className,
  ref,
  ...props
}: BinaryProps & { mixed?: boolean }) {
  return (
    <label className={cn(choice, "relative", className)}>
      <input
        {...props}
        type="checkbox"
        className="peer absolute inset-0 size-full cursor-pointer opacity-0"
        ref={(node) => {
          if (node) node.indeterminate = mixed;
          if (typeof ref === "function") return ref(node);
          if (ref) ref.current = node;
        }}
      />
      <span
        aria-hidden
        className={cn(
          indicator,
          "grid size-icon-control place-items-center rounded-choice bg-surface text-on-primary peer-checked:bg-primary peer-indeterminate:bg-primary [&>svg]:hidden peer-checked:[&>svg]:block peer-indeterminate:[&>svg]:block",
        )}
      >
        {mixed ? <MinusIcon /> : <CheckIcon />}
      </span>
      {label}
    </label>
  );
}
