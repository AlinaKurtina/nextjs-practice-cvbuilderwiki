"use client";

import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import DeleteAvatar from "@/app/(protected)/employees/[employeeId]/components/DeleteAvatar";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { Toaster } from "@/components/ui/toast";
import {
  PROFILE_QUERY,
  USER_DETAILS_QUERY,
} from "@/gql/queries/employees/queries";
import { getCurrentUserId } from "@/lib/utils";
import AvatarUploadForm from "../components/AvatarUploadForm";
import EditableFieldsForm from "../components/EditableFieldsForm";

function EmployeeProfilePage() {
  const params = useParams();
  const { currentUserId, isCurrentUser } = getCurrentUserId(params.employeeId);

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
        {isCurrentUser && data?.profile.avatar ? (
          <DeleteAvatar userId={String(currentUserId)} />
        ) : null}
        {isCurrentUser && <AvatarUploadForm />}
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
        isCurrentProfile={isCurrentUser}
      />
      {error && (
        <ErrorSpan errorMessage="Failed to fetch profile information." />
      )}
      <Toaster />
    </FlexWrapper>
  );
}

export default EmployeeProfilePage;
