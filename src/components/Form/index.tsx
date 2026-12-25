"use client";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import type { ComponentProps } from "react";
import { Input } from "../Input";
import { Select } from "../Select";

const { fieldContext, formContext, useFieldContext } = createFormHookContexts();

function useTextField() {
  const field = useFieldContext<string>();
  const { value, meta } = field.state;
  const error = meta.isTouched ? meta.errors[0] : undefined;
  return {
    name: field.name,
    value,
    onBlur: field.handleBlur,
    onValueChange: field.handleChange,
    error: typeof error === "string" ? error : error?.message,
  };
}
function FormInput(
  props: Omit<
    ComponentProps<typeof Input>,
    "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "error"
  >,
) {
  const { onValueChange, ...bindings } = useTextField();
  return <Input {...props} {...bindings} onChange={(e) => onValueChange(e.currentTarget.value)} />;
}
function FormSelect(
  props: Omit<ComponentProps<typeof Select>, keyof ReturnType<typeof useTextField>>,
) {
  return <Select {...props} {...useTextField()} />;
}
export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { Input: FormInput, Select: FormSelect },
  formComponents: {},
});
