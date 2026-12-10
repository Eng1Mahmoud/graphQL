import { prisma } from "../../lib/prisma.ts";
import { validateInput } from "../../shared/validation/validate-input.ts";
import { bookInputSchema } from "./book-schema.ts";

export type Book = {
  id: string;
  title: string;
};

export function getBooks(): Promise<Book[]> {
  return prisma.book.findMany();
}

export function getBook(id: string): Promise<Book | null> {
  return prisma.book.findUnique({
    where: { id },
  });
}

export function createBook(title: string): Promise<Book> {
  const input = validateInput(bookInputSchema, { title }, "Invalid book input.");
  return prisma.book.create({
    data: input,
  });
}

export function updateBook(id: string, title: string): Promise<Book> {
  const input = validateInput(bookInputSchema, { title }, "Invalid book input.");
  return prisma.book.update({
    where: { id },
    data: input,
  });
}

export function deleteBook(id: string): Promise<Book> {
  return prisma.book.delete({
    where: { id },
  });
}
