import { prisma } from "../../lib/prisma.ts";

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
  return prisma.book.create({
    data: { title },
  });
}

export function updateBook(id: string, title: string): Promise<Book> {
  return prisma.book.update({
    where: { id },
    data: { title },
  });
}

export function deleteBook(id: string): Promise<Book> {
  return prisma.book.delete({
    where: { id },
  });
}
