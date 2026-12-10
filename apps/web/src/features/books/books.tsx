"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { useState } from "react";
import { getApiErrorMessage } from "../../lib/api-error";
import { BookEditForm } from "./book-edit-form";
import { BookForm } from "./book-form";
import { DeleteBookButton } from "./delete-book-button";
import { CREATE_BOOK, GET_BOOKS, UPDATE_BOOK } from "./operations";

export function Books() {
  const { data, loading, error, refetch } = useQuery(GET_BOOKS, { ssr: false });
  const loadError = error && getApiErrorMessage(error, "تعذّر تحميل الكتب. حاول مرة أخرى.");
  const [createBook] = useMutation(CREATE_BOOK);
  const [updateBook] = useMutation(UPDATE_BOOK);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);

  async function handleCreateBook(title: string) {
    await createBook({ variables: { title } });
    void refetch().catch(() => {
      // The query error state reports a failed refresh separately from the mutation.
    });
  }

  async function handleUpdateBook(id: string, title: string) {
    await updateBook({ variables: { id, title } });
  }

  function handleBookDeleted() {
    void refetch().catch(() => {
      // The query error state reports a failed refresh separately from the mutation.
    });
  }

  return (
    <main className="container">
      <header><span className="eyebrow">مكتبتك الشخصية</span><h1>كل كتاب له بداية.</h1><p>اجمع الكتب اللي حابب تحتفظ بيها في مكان واحد.</p></header>
      <BookForm onCreateBook={handleCreateBook} />
      <section className="books-section" aria-labelledby="books-title">
        <div className="section-heading"><div><span className="eyebrow">المجموعة</span><h2 id="books-title">كتبك</h2></div>{data && <span className="count">{data.books.length} كتب</span>}</div>
        {loading && <p role="status">جارٍ تحميل الكتب...</p>}
        {loadError && <p className="error" role="alert">{loadError}</p>}
        {data &&
          (data.books.length ? (
            <ul className="book-list">
              {data.books.map((book, index) => (
                <li key={book.id}>
                  <span className="number">{String(index + 1).padStart(2, "0")}</span>
                  {editingBookId === book.id ? (
                    <BookEditForm
                      book={book}
                      onSave={handleUpdateBook}
                      onCancel={() => setEditingBookId(null)}
                    />
                  ) : (
                    <>
                      <span className="book-title" dir="auto">{book.title}</span>
                      <button
                        type="button"
                        className="button-secondary"
                        onClick={() => setEditingBookId(book.id)}
                      >
                        تعديل
                      </button>
                      <DeleteBookButton book={book} onDeleted={handleBookDeleted} />
                      <span className="arrow" aria-hidden="true">↗</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>لا توجد كتب بعد. أضف أول كتاب لك.</p>
          ))}
      </section>
      <footer>مساحة صغيرة لأفكار كبيرة.</footer>
    </main>
  );
}

