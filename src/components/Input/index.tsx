"use client";

import { useId, type ComponentProps } from "react";
import { Field, control, type FieldProps } from "../Field";

export function Input({
  label,
  error,
  id,
  className,
  ...props
}: ComponentProps<"input"> & FieldProps) {
  const uid = useId();
  id ??= uid;
  return (
    <Field id={id} label={label} error={error}>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={
          [props["aria-describedby"], error && `${id}-error`].filter(Boolean).join(" ") || undefined
        }
        className={control({ className })}
      />
    </Field>
  );
}
