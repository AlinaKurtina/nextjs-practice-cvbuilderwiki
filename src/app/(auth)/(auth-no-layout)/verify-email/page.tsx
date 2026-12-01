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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { ROUTES } from "@/lib/routes";
import { AUTH_ERROR_MESSAGES } from "../../errors";
import { catchError } from "@/lib/utils";

const VERIFY_EMAIL = gql`
  mutation verifyEmail($input: VerifyMailInput!) {
    verifyMail(mail: $input) 
}
`;

function VerifyEmailPage() {
  const [otp, setOtp] = useState("");
  const router = useRouter();
  const [verifyEmail, { loading, error }] = useMutation(VERIFY_EMAIL);

  function handleLater() {
    return router.push(ROUTES.main.employees);
  }

  async function handleConfirm() {
    try {
      const data = await verifyEmail({
        variables: {
          input: {
            otp: otp,
          },
        },
      });
      console.log(data);
      router.push(ROUTES.main.employees);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <FlexWrapper className="items-center justify-center flex-col mt-[25dvh] h-full w-screen gap-5">
      <FieldSet className="items-center">
        <FieldLegend className="text-[34px]! text-center">
          Email verification
        </FieldLegend>
        <FieldDescription className="text-[16px]!">
          Enter the verification code we sent to your email.
        </FieldDescription>
        <InputOTP maxLength={6} value={otp} onChange={(value) => setOtp(value)}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <FlexWrapper className="items-center flex-col gap-2">
          {error && (
            <ErrorSpan
              errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
            />
          )}
          <CommonButton handleClick={handleConfirm} disabled={loading}>
            {loading ? "CONFIRMING..." : "CONFIRM"}
          </CommonButton>
          <Button variant="ghost" className="text-xs" onClick={handleLater}>
            LATER
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default VerifyEmailPage;
