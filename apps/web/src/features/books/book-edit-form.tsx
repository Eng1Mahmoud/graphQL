"use client";

import { Form } from "../../shared/components/forms/form";
import { FormButton } from "../../shared/components/forms/form-button";
import { FormInput } from "../../shared/components/forms/form-input";
import { bookFormSchema, type BookFormValues } from "./book-schema";
import type { Book } from "./operations";

type BookEditFormProps = {
  book: Book;
  onSave: (id: string, title: string) => Promise<void>;
  onCancel: () => void;
};

export function BookEditForm({ book, onSave, onCancel }: BookEditFormProps) {
  async function submit(values: BookFormValues) {
    await onSave(book.id, values.title);
    onCancel();
  }

  return (
    <Form
      schema={bookFormSchema}
      defaultValues={{ title: book.title }}
      onSubmit={submit}
      className="book-edit-form"
      errorMessage="تعذّر تعديل الكتاب. حاول مرة أخرى."
    >
      <div className="book-edit-row">
        <FormInput<BookFormValues> name="title" label="عنوان الكتاب" />
        <div className="book-edit-actions">
          <FormButton pendingLabel="جارٍ الحفظ...">حفظ</FormButton>
          <FormButton type="button" className="button-secondary" onClick={onCancel}>
            إلغاء
          </FormButton>
        </div>
      </div>
    </Form>
  );
}
