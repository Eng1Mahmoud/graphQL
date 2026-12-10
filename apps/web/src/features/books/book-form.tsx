"use client";

import { Form } from "../../shared/components/forms/form";
import { FormButton } from "../../shared/components/forms/form-button";
import { FormInput } from "../../shared/components/forms/form-input";
import { bookFormSchema, type BookFormValues } from "./book-schema";

type BookFormProps = {
  onCreateBook: (title: string) => Promise<void>;
};

export function BookForm({ onCreateBook }: BookFormProps) {
  return (
    <section className="form-section" aria-labelledby="add-title">
      <h2 id="add-title">أضف كتابًا</h2>
      <Form
        schema={bookFormSchema}
        defaultValues={{ title: "" }}
        onSubmit={({ title }) => onCreateBook(title)}
        errorMessage="تعذّرت إضافة الكتاب. تأكد من تشغيل السيرفر وحاول مجددًا."
        resetOnSuccess
      >
        <div className="form-row">
          <FormInput<BookFormValues> name="title" label="اسم الكتاب" placeholder="مثال: Clean Code" />
          <FormButton pendingLabel="جارٍ الإضافة...">إضافة كتاب</FormButton>
        </div>
      </Form>
    </section>
  );
}
