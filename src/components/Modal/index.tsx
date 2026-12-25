"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { panel } from "../panel";

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  actions,
  closeLabel = "Close",
  ...props
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
  closeLabel?: string;
  "data-testid"?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          {...props}
          className={`${panel} fixed top-1/2 left-1/2 z-50 grid max-h-[90dvh] w-[min(28rem,92vw)] -translate-1/2 gap-grid overflow-auto p-card text-ink shadow-panel transition duration-(--motion-slow) ease-gentle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:-translate-y-[45%]`}
        >
          <div>
            <Dialog.Title className="pe-12 text-2xl">{title}</Dialog.Title>
            {description && (
              <Dialog.Description className="mt-1 text-muted">{description}</Dialog.Description>
            )}
          </div>
          {children}
          {actions && <div className="flex flex-wrap justify-end gap-2">{actions}</div>}
          <Dialog.Close
            aria-label={closeLabel}
            className="absolute end-2 top-2 grid size-control place-items-center rounded-control hover:bg-raised"
          >
            <XIcon aria-hidden className="size-icon-control" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
