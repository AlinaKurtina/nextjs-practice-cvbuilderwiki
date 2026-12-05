"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type {
  ResultOf,
  TypedDocumentNode,
} from "@graphql-typed-document-node/core";
import { type SubmitEvent, useRef, useState } from "react";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import MySelection from "@/components/common/Selection";
import { toast } from "@/components/ui/toast";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { UserData } from "@/types";
import type { PROFILE_QUERY, USER_DETAILS_QUERY } from "../profile/page";
import EditableInputFields from "./EditableInputFields";

const PROFILE_SELECTS = ["department", "position"];

interface Props {
  data: ResultOf<typeof PROFILE_QUERY> | undefined;
  additionalData: ResultOf<typeof USER_DETAILS_QUERY> | undefined;
  isCurrentProfile: boolean;
}

export const UPDATE_PROFILE_QUERY: TypedDocumentNode = gql`
mutation updateProfile($input: UpdateProfileInput!) {
  updateProfile(profile: $input) {
    id
    full_name
    first_name
    last_name
  }
}
`;

function EditableFieldsForm({ data, additionalData, isCurrentProfile }: Props) {
  const [updateProfile, { loading }] = useMutation(UPDATE_PROFILE_QUERY);
  const [hasChanged, setHasChanged] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { getNewItem } = useLocalStorage();
  const userId = getNewItem<UserData>("userData")?.id;

  const initialValues = {
    first_name: data?.profile?.first_name ?? "",
    last_name: data?.profile?.last_name ?? "",
    department: additionalData?.user?.department?.id ?? "",
    position: additionalData?.user?.position?.id ?? "",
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
          userId: userId,
          ...formData,
        },
      },
    });
    toast.add({
      title: "Success",
      description: "Profile information was updated.",
    });
  }

  return (
    <form
      className="flex flex-col w-[50dvw]"
      ref={formRef}
      onSubmit={handleUpdateProfile}
      onChange={checkDirty}
    >
      <FlexWrapper className="">
        <EditableInputFields
          profileData={data?.profile}
          isCurrentProfile={isCurrentProfile}
        />
      </FlexWrapper>
      <FlexWrapper className="w-full">
        {PROFILE_SELECTS.map((select, i) => (
          <MySelection
            // biome-ignore lint/suspicious/noArrayIndexKey: array is not going to be changed
            key={i}
            // name={select}
            placeholder={additionalData?.user[select]?.name ?? "Not specified"}
            className="h-10 w-full max-w-140"
            isDisabled={!isCurrentProfile}
          />
        ))}
      </FlexWrapper>
      {isCurrentProfile && (
        <FlexWrapper className="justify-end mt-3 gap-2">
          {!additionalData?.user.is_verified && (
            <CommonButton
              type="button"
              className="bg-transparent border-(--main-gray-dark) text-(--main-gray-dark) hover:text-white"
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
