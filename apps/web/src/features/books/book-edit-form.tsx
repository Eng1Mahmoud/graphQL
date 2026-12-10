"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "../../shared/components/forms/form";
import { FormInput } from "../../shared/components/forms/form-input";
import { bookFormSchema, type BookFormValues } from "./book-schema";
import type { Book } from "./operations";

type BookEditFormProps = {
  book: Book;
  onSave: (id: string, title: string) => Promise<void>;
  onCancel: () => void;
};

export function BookEditForm({ book, onSave, onCancel }: BookEditFormProps) {
  const form = useForm<BookFormValues>({ resolver: zodResolver(bookFormSchema), defaultValues: { title: book.title } });
  const {
    setError,
    formState: { errors, isSubmitting },
  } = form;

  async function submit(values: BookFormValues) {
    try {
      await onSave(book.id, values.title.trim());
      onCancel();
    } catch {
      setError("root.server", { message: "تعذّر تعديل الكتاب. حاول مرة أخرى." });
    }
  }

  return (
    <Form form={form} className="book-edit-form" onSubmit={submit}>
      <div className="book-edit-row">
        <FormInput<BookFormValues> name="title" label="عنوان الكتاب" />
        <div className="book-edit-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
          </button>
          <button type="button" className="button-secondary" onClick={onCancel} disabled={isSubmitting}>
            إلغاء
          </button>
        </div>
      </div>
      {errors.root?.server && <p className="error" role="alert">{errors.root.server.message}</p>}
    </Form>
  );
}
