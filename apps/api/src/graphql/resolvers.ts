import { GraphQLError } from "graphql";
import { createBook, deleteBook, getBook, getBooks, type Book, updateBook } from "../features/books/books.ts";

function validateBookTitle(title: string): string {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    throw new GraphQLError("Book title cannot be empty.", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }

  return trimmedTitle;
}

export const resolvers = {
  Query: {
    hello: (): string => "Hello, GraphQL!",
    books: async (): Promise<Book[]> => getBooks(),
    book: async (_parent: unknown, args: { id: string }): Promise<Book | null> =>
      getBook(args.id),
  },
  Mutation: {
    createBook: async (_parent: unknown, args: { title: string }): Promise<Book> =>
      createBook(validateBookTitle(args.title)),
    updateBook: async (
      _parent: unknown,
      args: { id: string; title: string },
    ): Promise<Book> => updateBook(args.id, validateBookTitle(args.title)),
    deleteBook: async (_parent: unknown, args: { id: string }): Promise<Book> =>
      deleteBook(args.id),
  },
};
