"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "../../shared/components/forms/form";
import { FormInput } from "../../shared/components/forms/form-input";
import { bookFormSchema, type BookFormValues } from "./book-schema";

type BookFormProps = {
  onCreateBook: (title: string) => Promise<void>;
};

export function BookForm({ onCreateBook }: BookFormProps) {
  const form = useForm<BookFormValues>({ resolver: zodResolver(bookFormSchema), defaultValues: { title: "" } });
  const {
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(values: BookFormValues) {
    try {
      await onCreateBook(values.title.trim());
      reset();
    } catch {
      setError("root.server", {
        message: "تعذّرت إضافة الكتاب. تأكد من تشغيل السيرفر وحاول مجددًا.",
      });
    }
  }

  return (
    <section className="form-section" aria-labelledby="add-title">
      <h2 id="add-title">أضف كتابًا</h2>
      <Form form={form} onSubmit={onSubmit}>
        <div className="form-row">
          <FormInput<BookFormValues> name="title" label="اسم الكتاب" placeholder="مثال: Clean Code" />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "جارٍ الإضافة..." : "إضافة كتاب"}
          </button>
        </div>
        {errors.root?.server && <p className="error" role="alert">{errors.root.server.message}</p>}
      </Form>
    </section>
  );
}
