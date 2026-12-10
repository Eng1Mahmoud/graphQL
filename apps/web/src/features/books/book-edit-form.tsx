"use client";

import { useForm } from "react-hook-form";
import type { Book } from "./operations";

type BookEditFormProps = {
  book: Book;
  onSave: (id: string, title: string) => Promise<void>;
  onCancel: () => void;
};

type BookEditValues = { title: string };

export function BookEditForm({ book, onSave, onCancel }: BookEditFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookEditValues>({ defaultValues: { title: book.title } });

  async function submit(values: BookEditValues) {
    try {
      await onSave(book.id, values.title.trim());
      onCancel();
    } catch {
      setError("root.server", { message: "تعذّر تعديل الكتاب. حاول مرة أخرى." });
    }
  }

  return (
    <form className="book-edit-form" onSubmit={handleSubmit(submit)} noValidate>
      <label htmlFor={`edit-title-${book.id}`}>عنوان الكتاب</label>
      <div className="book-edit-row">
        <input
          id={`edit-title-${book.id}`}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? `edit-error-${book.id}` : undefined}
          {...register("title", {
            validate: (value) => Boolean(value.trim()) || "اكتب اسم الكتاب.",
          })}
        />
        <div className="book-edit-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "جارٍ الحفظ..." : "حفظ"}
          </button>
          <button type="button" className="button-secondary" onClick={onCancel} disabled={isSubmitting}>
            إلغاء
          </button>
        </div>
      </div>
      {errors.title && <p id={`edit-error-${book.id}`} className="error" role="alert">{errors.title.message}</p>}
      {errors.root?.server && <p className="error" role="alert">{errors.root.server.message}</p>}
    </form>
  );
}
