"use client";

import { gql } from "@apollo/client";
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

const SIGNUP = gql`
  mutation signup($input: SignupInput!) {
  signup(auth: $input) {
    user {
      id
    }
    access_token
    refresh_token
  }
} 
`;

// FIXME: TURN WHOLE THING INTO A !FORM! LATER

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [signup, { loading, error }] = useMutation(SIGNUP);
  const router = useRouter();
  const { setNewItem } = useLocalStorage();

  async function handleSignUp() {
    try {
      const { data } = await signup({
        variables: {
          input: {
            email: email,
            password: password,
            confirmPassword: confirmPassword,
          },
        },
      });
      console.log(data);
      const userData = await data.signup;
      setNewItem("userData", {
        id: userData.user.id,
        access_token: userData.access_token,
        refresh_token: userData.refresh_token,
      });
      router.push(ROUTES.main.employees);
    } catch (err) {
      console.error(err);
    }
  }

  function handleRedirect() {
    return router.push(ROUTES.auth.signIn);
  }

  return (
    <FlexWrapper className="items-center justify-center mt-[20dvh] flex-col min-w-full">
      <FieldSet className="w-full items-center">
        <FieldLegend className="text-center text-[34px]!">
          Sign up now
        </FieldLegend>
        <FieldDescription className="text-center text-[16px]!">
          Welcome! Sign up to continue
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
        <InputField
          placeholder="Confirm Password"
          type="password"
          defaultValue={confirmPassword}
          onChange={(e) => setConfirmPassword(e.currentTarget.value)}
          error={error}
        />
        <FlexWrapper className="flex-col items-center gap-3">
          {error && (
            <ErrorSpan
              errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
            />
          )}
          <CommonButton handleClick={handleSignUp} disabled={loading}>
            {loading ? "SIGNING UP..." : "SIGN UP"}
          </CommonButton>
          <Button
            className="text-xs p-0"
            variant="ghost"
            onClick={handleRedirect}
          >
            I HAVE AN ACCOUNT
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default SignUp;
