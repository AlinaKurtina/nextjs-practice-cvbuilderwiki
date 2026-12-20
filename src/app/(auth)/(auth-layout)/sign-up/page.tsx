"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUpAction } from "@/app/actions/auth";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { ROUTES } from "@/lib/routes";
import InputField from "../../../../components/common/InputField";

function SignUp() {
  const [state, formAction, isPending] = useActionState(signUpAction, null);

  return (
    <FlexWrapper className="items-center justify-center mt-[20dvh] flex-col min-w-full">
      <form action={formAction} className="w-full">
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
            name="email"
            error={state?.error}
            required
          />
          <InputField
            placeholder="Password"
            type="password"
            name="password"
            error={state?.error}
            required
          />
          <InputField
            placeholder="Confirm Password"
            type="password"
            name="confirmPassword"
            error={state?.error}
            required
          />
          <FlexWrapper className="flex-col items-center gap-3">
            {state?.error && (
              <ErrorSpan
                errorMessage={state?.error}
              />
            )}
            <CommonButton disabled={isPending}>
              {isPending ? "SIGNING UP..." : "SIGN UP"}
            </CommonButton>
            <Button
              className="text-xs p-0"
              variant="ghost"
              nativeButton={false}
              render={<Link href={ROUTES.auth.signIn} />}
            >
              I HAVE AN ACCOUNT
            </Button>
          </FlexWrapper>
        </FieldSet>
      </form>
    </FlexWrapper>
  );
}

export default SignUp;
