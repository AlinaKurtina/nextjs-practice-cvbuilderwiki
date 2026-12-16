"use client";

import { useMutation } from "@apollo/client/react";
import type { ResultOf } from "@graphql-typed-document-node/core";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useRef, useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import { toast } from "@/components/ui/toast";
import { UPDATE_PROFILE_QUERY } from "@/gql/mutations/profile/mutations";
import type {
  PROFILE_QUERY,
  USER_DETAILS_QUERY,
} from "@/gql/queries/employees/queries";
import { ROUTES } from "@/lib/routes";
import { catchError, getCurrentUserId } from "@/lib/utils";
import PROFILE_ERRORS from "../errors";
import EditableInputFields from "./EditableInputFields";
import EditableSelects from "./EditableSelects";

interface ProfileFormProps {
  data: ResultOf<typeof PROFILE_QUERY> | undefined;
  additionalData: ResultOf<typeof USER_DETAILS_QUERY> | undefined;
  isCurrentProfile: boolean;
}

function EditableFieldsForm({
  data,
  additionalData,
  isCurrentProfile,
}: ProfileFormProps) {
  const [updateProfile, { loading, error }] = useMutation(UPDATE_PROFILE_QUERY);
  const [hasChanged, setHasChanged] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { currentUserId } = getCurrentUserId();
  const router = useRouter();

  const initialValues = {
    first_name: data?.profile?.first_name ?? "",
    last_name: data?.profile?.last_name ?? "",
    department: additionalData?.user?.department?.name ?? "",
    position: additionalData?.user?.position?.name ?? "",
  };

  function checkDirty() {
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);

    const isDirty = Object.entries(initialValues).some(
      ([key, initial]) => (formData.get(key) ?? "") !== initial,
    );

    setHasChanged(isDirty);
  }

  async function handleUpdateProfile(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    await updateProfile({
      variables: {
        input: {
          userId: currentUserId,
          ...formData,
        },
      },
    });
    toast.add({
      title: "Success",
      description: "Profile information was updated.",
    });
  }

  function handleRedirect() {
    return router.push(ROUTES.auth.verifyEmail);
  }

  return (
    <form
      className="flex flex-col w-[50dvw]"
      ref={formRef}
      onSubmit={handleUpdateProfile}
      onChange={checkDirty}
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
          {!additionalData?.user.is_verified && (
            <CommonButton
              type="button"
              className="bg-transparent border-(--main-gray-dark) text-(--main-gray-dark) hover:text-white"
              handleClick={handleRedirect}
            >
              VERIFY EMAIL
            </CommonButton>
          )}
          <CommonButton type="submit" disabled={!hasChanged}>
            {loading ? "UPDATING..." : "UPDATE"}
          </CommonButton>
        </FlexWrapper>
      )}
    </form>
  );
}

export default EditableFieldsForm;
