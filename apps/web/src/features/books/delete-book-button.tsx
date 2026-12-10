"use client";

import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { getApiErrorMessage } from "../../lib/api-error";
import { DELETE_BOOK, type Book } from "./operations";

export function DeleteBookButton({ book, onDeleted }: { book: Book; onDeleted: () => void }) {
  const [deleteBook, { loading }] = useMutation(DELETE_BOOK);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (!window.confirm(`هل تريد حذف كتاب «${book.title}»؟`)) return;
    setError(null);
    try {
      await deleteBook({ variables: { id: book.id } });
      onDeleted();
    } catch (error) {
      setError(getApiErrorMessage(error, "تعذّر حذف الكتاب. حاول مرة أخرى."));
    }
  }

  return (
    <div className="delete-book-action">
      <button type="button" className="button-danger" onClick={handleDelete} disabled={loading}>
        {loading ? "جارٍ الحذف..." : "حذف"}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
