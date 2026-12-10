import { createBook, getBook, getBooks, type Book } from "../features/books/books.ts";

export const resolvers = {
  Query: {
    hello: (): string => "Hello, GraphQL!",
    books: async (): Promise<Book[]> => getBooks(),
    book: (_parent: unknown, args: { id: string }): Book | null => getBook(args.id),
  },
  Mutation: {
    createBook: async (_parent: unknown, args: { title: string }): Promise<Book> =>
      createBook(args.title),
  },
};
