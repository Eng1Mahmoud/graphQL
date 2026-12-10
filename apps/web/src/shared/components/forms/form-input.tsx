"use client";

import { useId, type ComponentProps } from "react";
import { useFormContext, type FieldPath, type FieldValues } from "react-hook-form";

type FormInputProps<T extends FieldValues> = Omit<ComponentProps<"input">, "name" | "id"> & {
  name: FieldPath<T>;
  label: string;
};

export function FormInput<T extends FieldValues>({ name, label, ...input }: FormInputProps<T>) {
  const id = useId();
  const form = useFormContext<T>();
  const error = form.getFieldState(name, form.formState).error;
  const description = [input["aria-describedby"], error ? `${id}-error` : undefined].filter(Boolean).join(" ");

  return (
    <div className="form-input">
      <label htmlFor={id}>{label}</label>
      <input {...input} {...form.register(name)} id={id} aria-invalid={Boolean(error)} aria-describedby={description || undefined} />
      {error?.message && <p id={`${id}-error`} className="error" role="alert">{error.message}</p>}
    </div>
  );
}
