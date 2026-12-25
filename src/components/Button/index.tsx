import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const button = tv({
  base: "inline-flex min-h-control min-w-control items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-extrabold transition ease-gentle enabled:hover:brightness-95 motion-safe:enabled:hover:-translate-y-0.5 motion-safe:enabled:active:translate-y-0 motion-safe:enabled:active:scale-95 enabled:active:duration-(--motion-fast) disabled:bg-raised disabled:text-muted disabled:border-transparent",
  variants: {
    variant: {
      primary: "bg-primary text-on-primary",
      secondary: "border border-muted bg-surface text-ink",
    },
  },
  defaultVariants: { variant: "primary" },
});
export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & VariantProps<typeof button>) {
  return <button type={type} className={button({ variant, className })} {...props} />;
}
