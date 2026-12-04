import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";

type Book = {
  id: string;
  title: string;
};

const books: Book[] = [
  { id: "1", title: "Clean Code" },
  { id: "2", title: "The Pragmatic Programmer" },
];

let nextBookId = 3;

const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
  }

  type Query {
    hello: String!
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    createBook(title: String!): Book!
  }
`;

const resolvers = {
  Query: {
    hello: (): string => "Hello, GraphQL!",
    books: (): Book[] => books,
    book: (_parent: unknown, args: { id: string }): Book | null => {
      return books.find((book) => book.id === args.id) ?? null;
    },
  },
  Mutation: {
    createBook: (_parent: unknown, args: { title: string }): Book => {
      const newBook: Book = {
        id: String(nextBookId++),
        title: args.title,
      };

      books.push(newBook);
      return newBook;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

await server.start();

const app = express();

// apollo server middleware for express
let apolloServerMiddleware = expressMiddleware(server);

app.use("/graphql", cors(), express.json(), apolloServerMiddleware);

app.listen(4000, () => {
  console.log("Server ready at http://localhost:4000/graphql");
});
