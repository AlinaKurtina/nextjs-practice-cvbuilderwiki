"use client";

import { useMutation } from "@apollo/client/react";
import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { AUTH_ERROR_MESSAGES } from "@/app/(auth)/errors";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import InputField from "@/components/common/InputField";
import { CHANGE_PASSWORD } from "@/gql/mutations/user/mutations";
import { catchError } from "@/lib/utils";
import { toast } from "@/components/ui/toast";

interface ChangePasswordFields {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

function ChangePasswordForm() {
  const [changePassword, { loading, error }] = useMutation(CHANGE_PASSWORD);

  const values = useMemo(
    () => ({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    }),
    [],
  );
  const methods = useForm({
    values,
  });
  const {
    handleSubmit,
    register,
    reset,
    formState: { isDirty },
  } = methods;

  async function handleChange(formData: ChangePasswordFields) {
    await changePassword({
      variables: {
        input: {
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword,
        },
      },
    });
    reset();
    toast.add({
      type: "success",
      title: "Success",
      description: "Your password has been changed successfully.",
    });
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(handleChange)}
        className="w-full flex flex-col"
      >
        <p>Change password</p>
        <InputField
          type="password"
          placeholder="Password"
          required
          {...register("oldPassword")}
        />
        <InputField
          type="password"
          placeholder="New Password"
          required
          {...register("newPassword")}
        />
        <InputField
          type="password"
          placeholder="Confirm Password"
          required
          {...register("confirmPassword")}
        />
        {error && (
          <ErrorSpan
            errorMessage={catchError(error.message, AUTH_ERROR_MESSAGES)}
          />
        )}
        <CommonButton
          type="submit"
          className="mt-5 self-end"
          disabled={loading || !isDirty}
        >
          {loading ? "CHANGING..." : "CHANGE"}
        </CommonButton>
      </form>
    </FormProvider>
  );
}

export default ChangePasswordForm;
