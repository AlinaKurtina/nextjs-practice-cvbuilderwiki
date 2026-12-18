"use server";

import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_MAX_AGE,
  BASE_COOKIE_OPTIONS,
  REFRESH_TOKEN_MAX_AGE,
} from "@/lib/refreshToken";

export interface AuthSession {
  id: number | string;
  access_token: string;
  refresh_token: string;
}

export async function setAuthSession(session: AuthSession) {
  const cookieStore = await cookies();

  cookieStore.set("access_token", session.access_token, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  const longLivedOptions = {
    ...BASE_COOKIE_OPTIONS,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  };

  cookieStore.set("refresh_token", session.refresh_token, longLivedOptions);
  cookieStore.set("user_id", String(session.id), longLivedOptions);
}

export async function clearAuthSession() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  cookieStore.delete("user_id");
}

export async function getServerUserId(): Promise<number | null> {
  const cookieStore = await cookies();
  const id = cookieStore.get("user_id")?.value;
  return id ? Number(id) : null;
}
