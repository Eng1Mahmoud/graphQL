export const typeDefs = `#graphql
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
