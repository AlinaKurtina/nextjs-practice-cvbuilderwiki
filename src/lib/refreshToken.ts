import { print } from "graphql";
import { REFRESH_TOKEN } from "@/gql/mutations/auth/mutations";

// biome-ignore lint/style/noNonNullAssertion: it can't be null i put it there!!
const BACKEND_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL!;

const BASE_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

const ACCESS_TOKEN_MAX_AGE = 60 * 9;

const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 10;

async function refreshAccessToken(refreshToken: string): Promise<{
  access_token: string;
  refresh_token: string;
} | null> {
  try {
    const res = await fetch(BACKEND_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshToken}`,
      },
      body: JSON.stringify({
        query: print(REFRESH_TOKEN),
      }),
    });

    const { data, errors } = await res.json();
    if (errors || !data?.updateToken?.access_token) return null;

    return {
      access_token: data.updateToken.access_token,
      refresh_token: data.updateToken.refresh_token,
    };
  } catch {
    return null;
  }
}

export {
  BASE_COOKIE_OPTIONS,
  ACCESS_TOKEN_MAX_AGE,
  REFRESH_TOKEN_MAX_AGE,
  refreshAccessToken,
};
