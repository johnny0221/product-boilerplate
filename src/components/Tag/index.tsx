import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const tag = tv({
  base: "inline-flex rounded-pill px-2.5 py-1 text-sm font-bold",
  variants: { variant: { neutral: "bg-raised text-ink", accent: "bg-secondary text-on-primary" } },
  defaultVariants: { variant: "neutral" },
});
export function Tag({
  variant,
  className,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof tag>) {
  return <span className={tag({ variant, className })} {...props} />;
}
