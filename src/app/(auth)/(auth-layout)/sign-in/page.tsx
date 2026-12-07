"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import { ROUTES } from "@/lib/routes";
import { catchError } from "@/lib/utils";
import InputField from "../../../../components/common/InputField";
import { AUTH_ERROR_MESSAGES } from "../../errors";

const LOGIN: TypedDocumentNode = gql`
mutation login($input: AuthInput!) {
  login(auth: $input) {
    user {
      id
    }
    access_token
    refresh_token
  }
}
`;

// FIXME: TURN WHOLE THING INTO A !FORM! LATER

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, { loading, error }] = useMutation(LOGIN);
  const router = useRouter();
  const { setNewItem } = useLocalStorage();

  async function handleSignIn() {
    try {
      const { data } = await login({
        variables: {
          input: {
            email: email,
            password: password,
          },
        },
      });
      const userData = await data?.login;
      setNewItem("userData", {
        id: userData.user.id,
        access_token: userData.access_token,
        refresh_token: userData.refresh_token,
      });
      router.push(ROUTES.main.employees);
    } catch (err) {
      console.log(err);
    }
  }

  function handleRedirect() {
    return router.push(ROUTES.auth.forgotPassword);
  }

  return (
    <FlexWrapper className="items-center justify-center mt-[25dvh] flex-col min-w-full">
      <FieldSet className="w-full items-center">
        <FieldLegend className="text-center text-[34px]!">
          Welcome back
        </FieldLegend>
        <FieldDescription className="text-center text-[16px]!">
          Hello again! Sign in to continue
        </FieldDescription>
        <InputField
          placeholder="Email"
          type="email"
          defaultValue={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
          error={error}
        />
        <InputField
          placeholder="Password"
          type="password"
          defaultValue={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          error={error}
        />
        <FlexWrapper className="flex-col items-center gap-3">
          {error && (
            <ErrorSpan
              errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
            />
          )}
          <CommonButton handleClick={handleSignIn} disabled={loading}>
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </CommonButton>
          <Button
            className="text-xs p-0"
            variant="ghost"
            onClick={handleRedirect}
          >
            FORGOT PASSWORD
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default SignIn;
