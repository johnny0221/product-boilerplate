import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { panel } from "../panel";

const skeleton = tv({
  base: `${panel} grid gap-2 p-3`,
  variants: { variant: { text: "", card: "before:h-16 before:rounded-image before:bg-raised" } },
});
export function Skeleton({
  variant,
  className,
  ...props
}: ComponentProps<"div"> & VariantProps<typeof skeleton>) {
  return (
    <div aria-hidden className={skeleton({ variant, className })} {...props}>
      <div className="h-3 rounded-pill bg-raised" />
      <div className="h-3 w-2/5 rounded-pill bg-raised" />
    </div>
  );
}
