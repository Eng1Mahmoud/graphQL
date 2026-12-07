"use client";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { useState, type ReactNode } from "react";

export function GraphQLProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new ApolloClient({
    link: new HttpLink({ uri: "http://localhost:4000/graphql" }),
    cache: new InMemoryCache(),
  }));

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
