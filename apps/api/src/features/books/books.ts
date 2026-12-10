import { prisma } from "../../lib/prisma.ts";

export type Book = {
  id: string;
  title: string;
};

const books: Book[] = [
  { id: "1", title: "Clean Code" },
  { id: "2", title: "The Pragmatic Programmer" },
];

let nextBookId = 3;

export function getBooks(): Promise<Book[]> {
  return prisma.book.findMany();
}

export function getBook(id: string): Book | null {
  return books.find((book) => book.id === id) ?? null;
}

export function createBook(title: string): Promise<Book> {
  return prisma.book.create({
    data: { title },
  });
}
