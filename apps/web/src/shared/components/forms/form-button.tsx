"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useFormState } from "react-hook-form";

type FormButtonProps = ComponentPropsWithoutRef<"button"> & {
  pendingLabel?: string;
};

export function FormButton({
  children,
  type = "submit",
  pendingLabel,
  disabled,
  ...props
}: FormButtonProps) {
  const { isSubmitting } = useFormState();
  const isPending = type === "submit" && isSubmitting;

  return (
    <button {...props} type={type} disabled={disabled || isSubmitting} aria-busy={isPending || undefined}>
      {isPending ? (pendingLabel ?? children) : children}
    </button>
  );
}
