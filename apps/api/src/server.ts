import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import { formatGraphQLError } from "./graphql/format-error.ts";
import { handleGraphQLRequestError } from "./graphql/request-error-handler.ts";
import { typeDefs } from "./graphql/schema.ts";
import { resolvers } from "./graphql/resolvers.ts";

const server = new ApolloServer({ typeDefs, resolvers, formatError: formatGraphQLError });

await server.start();

const app = express();

app.use("/graphql", cors(), express.json(), expressMiddleware(server), handleGraphQLRequestError);

app.listen(4000, () => {
  console.log("Server ready at http://localhost:4000/graphql");
});
