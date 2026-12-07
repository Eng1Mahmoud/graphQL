import { gql, type TypedDocumentNode } from "@apollo/client";

export type Book = { id: string; title: string };

export const GET_BOOKS: TypedDocumentNode<{ books: Book[] }, Record<string, never>> = gql`
  query GetBooks {
    books { id title }
  }
`;

export const CREATE_BOOK: TypedDocumentNode<
  { createBook: Book },
  { title: string }
> = gql`
  mutation CreateBook($title: String!) {
    createBook(title: $title) { id title }
  }
`;
