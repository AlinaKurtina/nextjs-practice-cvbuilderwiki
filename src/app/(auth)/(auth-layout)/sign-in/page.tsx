"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInAction } from "@/app/actions/auth";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { ROUTES } from "@/lib/routes";
import InputField from "../../../../components/common/InputField";

function SignIn() {
  const [state, formAction, isPending] = useActionState(signInAction, null);

  return (
    <FlexWrapper className="items-center justify-center mt-[25dvh] flex-col min-w-full">
      <form action={formAction} className="w-full">
        <FieldSet className="w-full items-center">
          <FieldLegend className="text-center text-[34px]!">
            Welcome back
          </FieldLegend>
          <FieldDescription className="text-center text-[16px]!">
            Hello again! Sign in to continue
          </FieldDescription>
          <InputField
            name="email"
            placeholder="Email"
            type="email"
            required
            error={state?.error}
          />
          <InputField
            name="password"
            placeholder="Password"
            type="password"
            required
            error={state?.error}
          />
          <FlexWrapper className="flex-col items-center gap-3">
            {state?.error && <ErrorSpan errorMessage={state.error} />}
            <CommonButton type="submit" disabled={isPending}>
              {isPending ? "SIGNING IN..." : "SIGN IN"}
            </CommonButton>
            <Button
              className="text-xs p-0"
              variant="ghost"
              nativeButton={false}
              render={<Link href={ROUTES.auth.forgotPassword} />}
            >
              FORGOT PASSWORD
            </Button>
          </FlexWrapper>
        </FieldSet>
      </form>
    </FlexWrapper>
  );
}

export default SignIn;