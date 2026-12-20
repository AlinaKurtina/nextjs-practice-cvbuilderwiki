"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LOGIN, SIGNUP } from "@/gql/mutations/auth/mutations";
import { getClient } from "@/lib/ApolloClient";
import {
  ACCESS_TOKEN_MAX_AGE,
  BASE_COOKIE_OPTIONS,
  REFRESH_TOKEN_MAX_AGE,
} from "@/lib/refreshToken";
import { ROUTES } from "@/lib/routes";
import { catchError } from "@/lib/utils";
import type { UserData } from "@/types";
import { AUTH_ERROR_MESSAGES } from "../(auth)/errors";

async function setAuthSession(session: UserData) {
  const cookieStore = await cookies();

  cookieStore.set("access_token", session.access_token, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  const longLivedOptions = {
    ...BASE_COOKIE_OPTIONS,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  };

  const userIdOptions = {
    ...longLivedOptions,
    httpOnly: false,
  };

  cookieStore.set("refresh_token", session.refresh_token, longLivedOptions);
  cookieStore.set("user_id", String(session.id), userIdOptions);
}

async function clearAuthSession() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  cookieStore.delete("user_id");
}

async function getServerUserId(): Promise<number | null> {
  const cookieStore = await cookies();
  const id = cookieStore.get("user_id")?.value;
  return id ? Number(id) : null;
}

async function signInAction(
  _prevState: { error?: string } | null,
  formData: FormData,
) {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const { data } = await getClient().mutate({
      mutation: LOGIN,
      variables: {
        input: { email: email, password: password },
      },
    });

    if (!data?.login) {
      return { error: "Something went wrong." };
    }

    await setAuthSession({
      id: data.login.user.id,
      access_token: data.login.access_token,
      refresh_token: data.login.refresh_token,
    });
  } catch (err: unknown) {
    const rawMessage = err instanceof Error ? err.message : "";
    return { error: catchError(rawMessage, AUTH_ERROR_MESSAGES) };
  }
  redirect(ROUTES.main.employees);
}

async function signUpAction(
  _prevState: { error?: string } | null,
  formData: FormData,
) {
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  try {
    const { data } = await getClient().mutate({
      mutation: SIGNUP,
      variables: {
        input: {
          email: email,
          password: password,
          confirmPassword: confirmPassword,
        },
      },
    });

    if (!data?.signup) {
      return { error: "Something went wrong." };
    }

    await setAuthSession({
      id: data.signup.user.id,
      access_token: data.signup.access_token,
      refresh_token: data.signup.refresh_token,
    });
  } catch (err) {
    console.error("SIGN_IN_ACTION_ERROR:", err);
    const rawMessage = err instanceof Error ? err.message : "";
    return { error: catchError(rawMessage, AUTH_ERROR_MESSAGES) };
  }
  redirect(ROUTES.main.employees);
}

export {
  setAuthSession,
  clearAuthSession,
  getServerUserId,
  signInAction,
  signUpAction,
};
