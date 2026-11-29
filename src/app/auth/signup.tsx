"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import InputField from "./components/InputField";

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
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <FlexWrapper className="items-center justify-center mt-[25dvh] flex-col min-w-full">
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
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        <InputField
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <InputField
          placeholder="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.currentTarget.value)}
        />
        <FlexWrapper className="flex-col items-center gap-3">
          <CommonButton handleClick={handleSignUp}>SIGN UP</CommonButton>
          <Button className="text-xs p-0" variant="ghost">
            I HAVE AN ACCOUNT
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default SignUp;
