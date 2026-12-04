"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLabel, FieldSet } from "@/components/ui/field";
import { ROUTES } from "@/lib/routes";
import { catchError } from "@/lib/utils";
import InputField from "../../../../components/common/InputField";
import { AUTH_ERROR_MESSAGES } from "../../errors";

const RESET_PASSWORD = gql`
  mutation resetPassword($input: ResetPasswordInput!) {
    resetPassword(auth: $input)
  }
`;

function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetPassword, { loading, error }] = useMutation(RESET_PASSWORD);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  async function handleReset() {
    try {
      return await resetPassword({
        variables: {
          input: {
            newPassword: password,
            confirmPassword: confirmPassword,
          },
        },
        context: {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  function handleRedirect() {
    return router.push(ROUTES.auth.signIn);
  }

  return (
    <FlexWrapper className="h-full w-full justify-center items-center mt-[25dvh]">
      <FieldSet className="items-center">
        <FieldLabel className="text-[34px]!">Reset password</FieldLabel>
        <FieldDescription className="text-[16px]!">
          Here you should write a new password and confirm it
        </FieldDescription>
        <InputField
          type="password"
          placeholder="New password"
          onChange={(e) => setPassword(e.currentTarget.value)}
          defaultValue={password}
          error={error}
        />
        <InputField
          type="password"
          placeholder="Confirm password"
          onChange={(e) => setConfirmPassword(e.currentTarget.value)}
          defaultValue={confirmPassword}
          error={error}
        />
        <FlexWrapper className="items-center flex-col gap-2">
          {error && (
            <ErrorSpan
              errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
            />
          )}
          <CommonButton handleClick={handleReset} disabled={loading}>
            {loading ? "SUBMITTING..." : "SUBMIT"}
          </CommonButton>
          <Button variant="ghost" className="text-xs" onClick={handleRedirect}>
            GO TO SIGN IN
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

function ResetPasswordPage() {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <ResetPasswordForm />
    </Suspense>
  );
}

export default ResetPasswordPage;
