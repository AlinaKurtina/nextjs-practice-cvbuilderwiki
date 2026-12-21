"use client";

import { ApolloLink, CombinedGraphQLErrors, HttpLink } from "@apollo/client";
import { ErrorLink } from "@apollo/client/link/error";
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from "@apollo/client-integration-nextjs";
import { clearAuthSession } from "@/app/actions/auth";

function makeClient() {
  const httpLink = new HttpLink({
    uri: "/api/graphql",
    fetchOptions: {
      // for future overriding
    },
  });

  const errorLink = new ErrorLink(({ error }) => {
    const isUnauthenticated =
      CombinedGraphQLErrors.is(error) &&
      error.errors.some((err) => err.extensions?.code === "UNAUTHENTICATED");

    if (isUnauthenticated && typeof window !== "undefined") {
      clearAuthSession().then(() => {
        window.location.replace("/sign-in");
      });
    }
  });

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: ApolloLink.from([errorLink, httpLink]),
  });
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}
