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
import { ROUTES } from "@/lib/routes";
import { catchError } from "@/lib/utils";
import InputField from "../../../../components/common/InputField";
import { AUTH_ERROR_MESSAGES } from "../../errors";

const FORGOT_PASSWORD = gql`
mutation forgotPassword($input: ForgotPasswordInput!) {
  forgotPassword(auth: $input)
}
`;

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sendEmail, { loading, error }] = useMutation(FORGOT_PASSWORD);
  const router = useRouter();

  async function handleSendEmail() {
    return await sendEmail({
      variables: {
        input: {
          email: email,
        },
      },
    });
  }

  function handleCancel() {
    return router.push(ROUTES.auth.signIn);
  }

  return (
    <FlexWrapper className="items-center justify-center flex-col mt-[30dvh]">
      <FieldSet>
        <FieldLegend className="text-center text-[34px]!">
          Forgot password
        </FieldLegend>
        <FieldDescription className="text-center text-[16px]!">
          We will sent you an email with further instructions
        </FieldDescription>
        <FlexWrapper className="items-center flex-col">
          <InputField
            placeholder="Email"
            type="email"
            onChange={(e) => setEmail(e.currentTarget.value)}
            defaultValue={email}
            error={error}
          />
        </FlexWrapper>
        <FlexWrapper className="items-center flex-col gap-2">
          {error && (
            <ErrorSpan
              errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
            />
          )}
          <CommonButton handleClick={handleSendEmail} disabled={loading}>
            {loading ? "CHECKING YOUR EMAIL..." : "RESET PASSWORD"}
          </CommonButton>
          <Button variant="ghost" className="text-xs" onClick={handleCancel}>
            CANCEL
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default ForgotPasswordPage;
