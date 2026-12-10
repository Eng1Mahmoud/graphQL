import { createBook, deleteBook, getBook, getBooks, type Book, updateBook } from "../features/books/book-service.ts";

export const resolvers = {
  Query: {
    hello: (): string => "Hello, GraphQL!",
    books: async (): Promise<Book[]> => getBooks(),
    book: async (_parent: unknown, args: { id: string }): Promise<Book | null> =>
      getBook(args.id),
  },
  Mutation: {
    createBook: async (_parent: unknown, args: { title: string }): Promise<Book> =>
      createBook(args.title),
    updateBook: async (
      _parent: unknown,
      args: { id: string; title: string },
    ): Promise<Book> => updateBook(args.id, args.title),
    deleteBook: async (_parent: unknown, args: { id: string }): Promise<Book> =>
      deleteBook(args.id),
  },
};
