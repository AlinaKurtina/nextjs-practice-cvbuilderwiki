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
import { logout } from "./utils";

async function refreshTokens(): Promise<string> {
  const raw = localStorage.getItem("userData");
  const userData = raw ? JSON.parse(raw) : null;
  const refreshToken = userData?.refresh_token;

  if (!refreshToken) throw new Error("No refresh token");

  // biome-ignore lint/style/noNonNullAssertion: there's no way it would be null
  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${refreshToken}`,
    },
    body: JSON.stringify({
      query: `
        mutation updateToken {
          updateToken {
            access_token
            refresh_token
          }
        }
      `,
    }),
  });

  const { data, errors } = await res.json();
  if (errors || !data?.updateToken?.access_token) {
    throw new Error("Refresh failed");
  }

  localStorage.setItem(
    "userData",
    JSON.stringify({
      ...userData,
      access_token: data.updateToken.access_token,
      refresh_token: data.updateToken.refresh_token,
    }),
  );

  return data.updateToken.access_token;
}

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
        ? JSON.parse(localStorage.getItem("userData") ?? "")?.access_token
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
    if (CombinedGraphQLErrors.is(error)) {
      const isUnauthenticated = error.errors.some(
        (err) => err.extensions?.code === "UNAUTHENTICATED",
      );
      if (!isUnauthenticated) return;
    }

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
