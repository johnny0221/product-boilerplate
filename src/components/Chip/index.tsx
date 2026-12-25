import type { ComponentProps } from "react";
import { tv } from "tailwind-variants";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

const chip = tv({
  base: "inline-flex min-h-11 items-center gap-2 rounded-pill border border-muted px-3 py-2 text-sm font-bold transition disabled:opacity-60",
  variants: { selected: { true: "bg-raised", false: "bg-surface hover:bg-raised" } },
});
type ChipProps = ComponentProps<"button"> &
  ({ selected: boolean; removeLabel?: never } | { removeLabel: string; selected?: never });
export function Chip({ selected, removeLabel, className, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={removeLabel}
      className={chip({ selected: selected ?? true, className })}
      {...props}
    >
      {selected && <CheckIcon aria-hidden className="size-icon-inline" />}
      {children}
      {removeLabel && <XIcon aria-hidden className="size-icon-inline" />}
    </button>
  );
}
