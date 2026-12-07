import { createBook, getBook, getBooks, type Book } from "../features/books/books.ts";

export const resolvers = {
  Query: {
    hello: (): string => "Hello, GraphQL!",
    books: (): Book[] => getBooks(),
    book: (_parent: unknown, args: { id: string }): Book | null => getBook(args.id),
  },
  Mutation: {
    createBook: (_parent: unknown, args: { title: string }): Book => createBook(args.title),
  },
};
