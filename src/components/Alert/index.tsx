import { tv, type VariantProps } from "tailwind-variants";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { cn } from "@/lib/cn";
import { panel, type PanelProps } from "../panel";

const alert = tv({
  base: "size-icon-control shrink-0 mt-0.5",
  variants: { variant: { info: "text-focus", success: "text-success", error: "text-error" } },
});
const symbols = { info: InfoIcon, success: CheckCircleIcon, error: WarningCircleIcon };
export function Alert({
  variant = "info",
  title,
  children,
  className,
  ...props
}: PanelProps & VariantProps<typeof alert>) {
  const Symbol = symbols[variant];
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(panel, "flex items-start gap-3 p-3.5", className)}
      {...props}
    >
      <Symbol aria-hidden className={alert({ variant })} />
      <div>
        <strong className="font-extrabold">{title}</strong>
        {children && <div className="mt-1 text-sm text-muted">{children}</div>}
      </div>
    </div>
  );
}
