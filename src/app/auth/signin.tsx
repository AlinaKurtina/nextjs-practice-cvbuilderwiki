"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import InputField from "./components/InputField";

const LOGIN = gql`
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
      console.log(data);
    } catch (err) {
      console.log(err);
    }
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
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        <InputField
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <FlexWrapper className="flex-col items-center gap-3">
          <CommonButton handleClick={handleSignIn}>SIGN IN</CommonButton>
          <Button className="text-xs p-0" variant="ghost">
            FORGOT PASSWORD
          </Button>
        </FlexWrapper>
      </FieldSet>
    </FlexWrapper>
  );
}

export default SignIn;
