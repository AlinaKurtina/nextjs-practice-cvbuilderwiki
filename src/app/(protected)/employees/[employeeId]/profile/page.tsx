"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { Toaster } from "@/components/ui/toast";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { UserData } from "@/types";
import AvatarUploadForm from "../components/AvatarUploadForm";
import EditableFieldsForm from "../components/EditableFieldsForm";
import { X } from "lucide-react";
import DeleteAvatar from "@/components/common/DeleteAvatar";

export const PROFILE_QUERY: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    id
    avatar
    first_name
    last_name
    full_name
    created_at
  }
}
`;

export const USER_DETAILS_QUERY: TypedDocumentNode = gql`
query user($input: ID!) {
  user(userId: $input) {
  id
  email
  is_verified
  department {
  name
  }
  position {
  name
  }
  }
}
`;

function EmployeeProfilePage() {
  const params = useParams();
  const { getNewItem } = useLocalStorage();
  const currentUserId = getNewItem<UserData>("userData")?.id;
  const isCurrentProfile = params.employeeId === currentUserId;

  const { data, loading, error } = useQuery(PROFILE_QUERY, {
    variables: {
      input: params.employeeId,
    },
  });

  const { data: additionalData } = useQuery(USER_DETAILS_QUERY, {
    variables: {
      input: params.employeeId,
    },
  });

  if (loading) return <Loader />;

  return (
    <FlexWrapper className="items-center justify-center flex-col mt-5 gap-5">
      <FlexWrapper className="gap-10 relative">
        <AvatarWithFallback
          avatar={data?.profile.avatar}
          firstName={data?.profile.first_name}
          className="size-40"
        />
        {isCurrentProfile && data?.profile.avatar ? (
          <DeleteAvatar userId={currentUserId} />
        ) : null}
        {isCurrentProfile && <AvatarUploadForm />}
      </FlexWrapper>
      <h3 className="text-2xl">
        {data?.profile.full_name ?? "Name is not set"}
      </h3>
      <FlexWrapper className="flex-col items-center">
        <span className="text-black/60">{additionalData?.user.email}</span>
        <span>
          A member since{" "}
          {new Date(Number(data?.profile.created_at)).toLocaleDateString()}{" "}
        </span>
      </FlexWrapper>
      <EditableFieldsForm
        data={data}
        additionalData={additionalData}
        isCurrentProfile={isCurrentProfile}
      />
      {error && (
        <ErrorSpan errorMessage="Failed to fetch profile information." />
      )}
      <Toaster />
    </FlexWrapper>
  );
}

export default EmployeeProfilePage;
