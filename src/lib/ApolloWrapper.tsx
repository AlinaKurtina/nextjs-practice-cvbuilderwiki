"use client";

import { ApolloLink, HttpLink } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";

function makeClient() {
  const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_GRAPHQL_URL,
    fetchOptions: {
      // for future overriding
    },
  });

  const authLink = new SetContextLink(({ headers }) => {
    const token =
      typeof window !== "undefined"
        ? JSON.parse(localStorage.getItem("userData")!)?.access_token
        : null;

    return {
      headers: {
        ...headers,
        Authorization:
          headers?.Authorization ?? (token ? `Bearer ${token}` : ""),
      },
    };
  });

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: ApolloLink.from([authLink, httpLink]),
  });
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}
