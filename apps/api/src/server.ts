import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import { typeDefs } from "./graphql/schema.ts";
import { resolvers } from "./graphql/resolvers.ts";

const server = new ApolloServer({ typeDefs, resolvers });

await server.start();

const app = express();

// apollo server middleware for express
let apolloServerMiddleware = expressMiddleware(server);

app.use("/graphql", cors(), express.json(), apolloServerMiddleware);

app.listen(4000, () => {
  console.log("Server ready at http://localhost:4000/graphql");
});
