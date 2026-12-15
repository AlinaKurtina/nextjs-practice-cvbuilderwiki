"use client";

import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { AUTH_ERROR_MESSAGES } from "@/app/(auth)/errors";
import { CHANGE_PASSWORD } from "@/app/gql/mutations/user/userQueries";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import InputField from "@/components/common/InputField";
import { catchError } from "@/lib/utils";

function ChangePasswordForm() {
  const [changePassword, { loading, error }] = useMutation(CHANGE_PASSWORD);

  function handleChange(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    changePassword({
      variables: {
        input: {
          oldPassword: formData.get("oldPassword"),
          newPassword: formData.get("newPassword"),
          confirmPassword: formData.get("confirmPassword"),
        },
      },
    });
  }

  return (
    <form onSubmit={handleChange} className="w-full flex flex-col">
      <p>Change password</p>
      <InputField
        type="password"
        placeholder="Password"
        name="oldPassword"
        className="max-w-full"
        error={error}
      />
      <InputField
        type="password"
        placeholder="New Password"
        name="newPassword"
        className="max-w-full"
        error={error}
      />
      <InputField
        type="password"
        placeholder="Confirm Password"
        name="confirmPassword"
        className="max-w-full"
        error={error}
      />
      {error && (
        <ErrorSpan
          errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
        />
      )}
      <CommonButton type="submit" className="mt-5 self-end">
        {loading ? "CHANGING..." : "CHANGE"}
      </CommonButton>
    </form>
  );
}

export default ChangePasswordForm;
