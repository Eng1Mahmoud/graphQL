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

export const UPDATE_BOOK: TypedDocumentNode<
  { updateBook: Book },
  { id: string; title: string }
> = gql`
  mutation UpdateBook($id: ID!, $title: String!) {
    updateBook(id: $id, title: $title) { id title }
  }
`;

export const DELETE_BOOK: TypedDocumentNode<
  { deleteBook: Book },
  { id: string }
> = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) { id title }
  }
`;
