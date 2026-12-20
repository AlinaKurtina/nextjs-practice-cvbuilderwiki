import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import {
  ACCESS_TOKEN_MAX_AGE,
  BASE_COOKIE_OPTIONS,
  REFRESH_TOKEN_MAX_AGE,
  refreshAccessToken,
} from "@/lib/refreshToken";

// biome-ignore lint/style/noNonNullAssertion: it can't be null i put it there!!
const BACKEND_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL!;

async function forwardGraphQL(body: string, token?: string) {
  return fetch(BACKEND_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body,
  });
}

async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;
  const body = await req.text();

  let backendRes = await forwardGraphQL(body, accessToken);
  let json = await backendRes.json();

  const isUnauthenticated = json.errors?.some(
    (err: { extensions?: { code?: string } }) =>
      err.extensions?.code === "UNAUTHENTICATED",
  );

  if (isUnauthenticated && refreshToken) {
    const newTokens = await refreshAccessToken(refreshToken);

    if (newTokens) {
      backendRes = await forwardGraphQL(body, newTokens.access_token);
      json = await backendRes.json();

      const response = NextResponse.json(json, { status: backendRes.status });
      response.cookies.set("access_token", newTokens.access_token, {
        ...BASE_COOKIE_OPTIONS,
        maxAge: ACCESS_TOKEN_MAX_AGE,
      });
      response.cookies.set("refresh_token", newTokens.refresh_token, {
        ...BASE_COOKIE_OPTIONS,
        maxAge: REFRESH_TOKEN_MAX_AGE,
      });
      return response;
    }
  }

  return NextResponse.json(json, { status: backendRes.status });
}

export { POST };
