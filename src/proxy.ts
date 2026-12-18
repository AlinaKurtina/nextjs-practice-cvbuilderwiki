import { type NextRequest, NextResponse } from "next/server";
import {
  ACCESS_TOKEN_MAX_AGE,
  BASE_COOKIE_OPTIONS,
  REFRESH_TOKEN_MAX_AGE,
  refreshAccessToken,
} from "@/lib/refreshToken";

const PROTECTED_ROUTES = ["/cvs", "/dashboard", "/profile"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route),
  );

  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;

  if (isProtected && !accessToken && !refreshToken) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  if (isProtected && !accessToken && refreshToken) {
    const newTokens = await refreshAccessToken(refreshToken);

    if (newTokens) {
      const res = NextResponse.next();
      res.cookies.set("access_token", newTokens.access_token, {
        ...BASE_COOKIE_OPTIONS,
        maxAge: ACCESS_TOKEN_MAX_AGE,
      });
      res.cookies.set("refresh_token", newTokens.refresh_token, {
        ...BASE_COOKIE_OPTIONS,
        maxAge: REFRESH_TOKEN_MAX_AGE,
      });
      return res;
    }

    const loginRes = NextResponse.redirect(new URL("/sign-in", req.url));
    loginRes.cookies.delete("access_token");
    loginRes.cookies.delete("refresh_token");
    loginRes.cookies.delete("user_id");
    return loginRes;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
