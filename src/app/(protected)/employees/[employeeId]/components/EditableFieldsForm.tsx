"use client";

import { useMutation } from "@apollo/client/react";
import type { ResultOf } from "@graphql-typed-document-node/core";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { toast } from "@/components/ui/toast";
import { UPDATE_PROFILE_QUERY } from "@/gql/mutations/profile/mutations";
import { SEND_VERIFICATION } from "@/gql/mutations/user/mutations";
import type {
  PROFILE_QUERY,
  USER_DETAILS_QUERY,
} from "@/gql/queries/employees/queries";
import { ROUTES } from "@/lib/routes";
import { catchError, getCurrentUserId } from "@/lib/utils";
import PROFILE_ERRORS from "../errors";
import EditableInputFields from "./EditableInputFields";
import EditableSelects from "./EditableSelects";

interface ProfileFormFields {
  first_name: string;
  last_name: string;
  department: string;
  position: string;
}

interface Props {
  data: ResultOf<typeof PROFILE_QUERY> | undefined;
  additionalData: ResultOf<typeof USER_DETAILS_QUERY> | undefined;
  isCurrentProfile: boolean;
}

function EditableFieldsForm({ data, additionalData, isCurrentProfile }: Props) {
  const [updateProfile, { loading, error }] = useMutation(UPDATE_PROFILE_QUERY);
  const [sendVerification, { error: verificationError }] =
    useMutation(SEND_VERIFICATION);
  const { currentUserId } = getCurrentUserId();
  const router = useRouter();

  const values = useMemo(
    () => ({
      first_name: data?.profile?.first_name ?? "",
      last_name: data?.profile?.last_name ?? "",
      department: additionalData?.user?.department?.name ?? "",
      position: additionalData?.user?.position?.name ?? "",
    }),
    [data, additionalData],
  );
  const methods = useForm({
    values,
  });
  const {
    handleSubmit,
    formState: { isDirty },
  } = methods;

  async function handleUpdateProfile(formData: ProfileFormFields) {
    await updateProfile({
      variables: {
        input: {
          userId: currentUserId,
          first_name: formData.first_name,
          last_name: formData.last_name,
        },
      },
    });
    toast.add({
      type: "Success",
      title: "Success",
      description: "Profile information was updated.",
    });
  }

  async function handleRedirect() {
    await sendVerification({
      variables: {
        input: additionalData?.user.email,
      },
    });

    if (!verificationError) {
      return router.push(ROUTES.auth.verifyEmail);
    }
  }

  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col w-[50dvw]"
        onSubmit={handleSubmit(handleUpdateProfile)}
      >
        {error && (
          <ErrorSpan errorMessage={catchError(error.message, PROFILE_ERRORS)} />
        )}
        <FlexWrapper className="gap-2">
          <EditableInputFields
            profileData={data?.profile}
            isCurrentProfile={isCurrentProfile}
          />
        </FlexWrapper>
        <EditableSelects
          additionalData={additionalData}
          isCurrentProfile={isCurrentProfile}
        />
        {isCurrentProfile && (
          <FlexWrapper className="justify-end mt-5 gap-2">
            {verificationError && (
              <ErrorSpan errorMessage={verificationError?.message} />
            )}
            <CommonButton
              type="button"
              className="bg-transparent border-(--main-gray-dark) text-(--main-gray-dark) hover:text-white"
              handleClick={handleRedirect}
              disabled={additionalData?.user.is_verified}
            >
              {additionalData?.user.is_verified ? "VERIFIED" : "VERIFY"}
            </CommonButton>
            <CommonButton type="submit" disabled={!isDirty || loading}>
              {loading ? "UPDATING..." : "UPDATE"}
            </CommonButton>
          </FlexWrapper>
        )}
      </form>
    </FormProvider>
  );
}

export default EditableFieldsForm;
