"use client";

import { useForm } from "react-hook-form";

type BookFormValues = {
  title: string;
};

type BookFormProps = {
  onCreateBook: (title: string) => Promise<void>;
};

export function BookForm({ onCreateBook }: BookFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookFormValues>({ defaultValues: { title: "" } });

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
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="title">اسم الكتاب</label>
        <div className="form-row">
          <input
            id="title"
            placeholder="مثال: Clean Code"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
            {...register("title", {
              validate: (value) => Boolean(value.trim()) || "اكتب اسم الكتاب.",
            })}
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "جارٍ الإضافة..." : "إضافة كتاب"}
          </button>
        </div>
        {errors.title && <p id="title-error" className="error" role="alert">{errors.title.message}</p>}
        {errors.root?.server && <p className="error" role="alert">{errors.root.server.message}</p>}
      </form>
    </section>
  );
}
