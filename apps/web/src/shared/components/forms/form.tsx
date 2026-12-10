"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type SubmitHandler,
} from "react-hook-form";
import type { ZodType } from "zod";
import { applyServerErrors } from "./apply-server-errors";

type FormProps<Input extends FieldValues, Output extends FieldValues> = {
  schema: ZodType<Output, Input>;
  defaultValues: DefaultValues<Input>;
  onSubmit: SubmitHandler<Output>;
  children: ReactNode;
  className?: string;
  errorMessage?: string;
  resetOnSuccess?: boolean;
};

export function Form<Input extends FieldValues, Output extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  children,
  className,
  errorMessage = "حدث خطأ. حاول مرة أخرى.",
  resetOnSuccess = false,
}: FormProps<Input, Output>) {
  // The schema can transform raw input before passing it to onSubmit.
  const form = useForm<Input, unknown, Output>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  const serverError = form.formState.errors.root?.server;

  const submit: SubmitHandler<Output> = async (values, event) => {
    try {
      await onSubmit(values, event);
    } catch (error) {
      applyServerErrors(error, form, errorMessage);
      // Keep the entered values so the user can correct them and retry.
      return;
    }

    if (resetOnSuccess) {
      form.reset();
    }
  };

  return (
    <FormProvider {...form}>
      <form className={className} onSubmit={form.handleSubmit(submit)} noValidate>
        {children}
        {serverError?.message && <p className="error" role="alert">{serverError.message}</p>}
      </form>
    </FormProvider>
  );
}
