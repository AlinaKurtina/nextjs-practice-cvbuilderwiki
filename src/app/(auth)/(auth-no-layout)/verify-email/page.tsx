"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import { ROUTES } from "@/lib/routes";
import type { UserData } from "@/types";

const VERIFY_EMAIL = gql`
  mutation verifyEmail($input: VerifyMailInput!) {
    verifyMail(mail: $input) 
}
`;

function VerifyEmailPage() {
  const [otp, setOtp] = useState("");
  const router = useRouter();
  const [verifyEmail, { loading, error }] = useMutation(VERIFY_EMAIL);
  const { getNewItem } = useLocalStorage();
  const userData: UserData | null = getNewItem("userData");
  const token = userData?.access_token;

  function handleLater() {
    return router.push(ROUTES.auth.signIn);
  }

  async function handleConfirm() {
    console.log(token);
    try {
      return await verifyEmail({
        variables: {
          input: {
            otp: otp,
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
          <CommonButton handleClick={handleConfirm}>CONFIRM</CommonButton>
          <Button variant="ghost" className="text-xs" onClick={handleLater}>
            LATER
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default VerifyEmailPage;
