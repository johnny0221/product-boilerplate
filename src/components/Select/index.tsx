"use client";

import { useId } from "react";
import { Select as Picker } from "@base-ui/react/select";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { Field, control, type FieldProps } from "../Field";
import { type Options } from "../choices";

export function Select({
  options,
  value,
  onValueChange,
  name,
  required,
  disabled,
  label,
  error,
  placeholder,
  id,
  ...props
}: FieldProps & Options & { placeholder?: string }) {
  const uid = useId();
  id ??= uid;
  return (
    <Field label={label} id={id} error={error}>
      <Picker.Root<string>
        items={options}
        value={value || null}
        name={name}
        required={required}
        disabled={disabled}
        onValueChange={(v) => {
          if (v !== null) onValueChange(v);
        }}
      >
        <Picker.Trigger
          {...props}
          id={id}
          aria-labelledby={`${id}-label`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={control({ className: "group flex items-center justify-between gap-2" })}
        >
          <Picker.Value placeholder={placeholder} />
          <CaretDownIcon
            aria-hidden
            className="size-icon-inline shrink-0 group-data-popup-open:rotate-180"
          />
        </Picker.Trigger>
        <Picker.Portal>
          <Picker.Positioner alignItemWithTrigger={false} sideOffset={4} className="z-60">
            <Picker.Popup className="max-h-(--available-height) w-(--anchor-width) overflow-auto rounded-control border border-divider bg-surface p-1 text-ink shadow-panel">
              {options.map((o) => (
                <Picker.Item
                  key={o.value}
                  value={o.value}
                  disabled={o.disabled}
                  className="flex min-h-control items-center gap-2 rounded-control px-3 data-selected:bg-raised data-highlighted:outline-2 data-highlighted:-outline-offset-2 data-highlighted:outline-focus data-disabled:opacity-60"
                >
                  <Picker.ItemIndicator>
                    <CheckIcon aria-hidden className="size-icon-inline" />
                  </Picker.ItemIndicator>
                  <Picker.ItemText>{o.label}</Picker.ItemText>
                </Picker.Item>
              ))}
            </Picker.Popup>
          </Picker.Positioner>
        </Picker.Portal>
      </Picker.Root>
    </Field>
  );
}
