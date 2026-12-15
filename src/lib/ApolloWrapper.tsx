"use client";

import {
  ApolloLink,
  CombinedGraphQLErrors,
  HttpLink,
  Observable,
} from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ErrorLink } from "@apollo/client/link/error";
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";
import { logout, refreshTokens } from "./utils";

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
        ? JSON.parse(localStorage.getItem("userData") ?? "{}")?.access_token
        : null;

    return {
      headers: {
        ...headers,
        Authorization:
          headers?.Authorization ?? (token ? `Bearer ${token}` : ""),
      },
    };
  });

  const errorLink = new ErrorLink(({ error, operation, forward }) => {
    const isUnauthenticated =
      CombinedGraphQLErrors.is(error) &&
      error.errors.some((err) => err.extensions?.code === "UNAUTHENTICATED");

    if (!isUnauthenticated) return;

    return new Observable((observer) => {
      refreshTokens()
        .then((newAccessToken) => {
          operation.setContext(({ headers = {} }) => ({
            headers: {
              ...headers,
              Authorization: `Bearer ${newAccessToken}`,
            },
          }));
          forward(operation).subscribe(observer);
        })
        .catch(() => {
          logout();
          observer.error(error);
        });
    });
  });

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: ApolloLink.from([errorLink, authLink, httpLink]),
  });
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}
