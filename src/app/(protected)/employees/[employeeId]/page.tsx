"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import MySelection from "@/components/common/Selection";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import AvatarUploadForm from "./components/AvatarUploadForm";

const PROFILE_INPUTS = ["first_name", "last_name"];
const PROFILE_SELECTS = ["department", "position"];

const PROFILE_QUERY: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    avatar
    first_name
    last_name
    full_name
    created_at
  }
}
`;

const USER_DETAILS_QUERY: TypedDocumentNode = gql`
query user($input: ID!) {
  user(userId: $input) {
  email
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
  const currentUserId = getNewItem("userData")?.id;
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

  if (error) {
    console.log(error);
  }

  return (
    <FlexWrapper className="items-center justify-center flex-col mt-5 gap-5">
      <FlexWrapper className="gap-10">
        <AvatarWithFallback
          avatar={data?.profile.avatar}
          firstName={data?.profile.first_name}
          className="size-40"
        />
        {isCurrentProfile && <AvatarUploadForm />}
      </FlexWrapper>
      <h3 className="text-2xl">{data?.profile.full_name ?? "Name is not set"}</h3>
      <FlexWrapper className="flex-col items-center">
        <span className="text-black/60">
          {additionalData?.user.email}
        </span>
        <span>
          A member since{" "}
          {new Date(Number(data?.profile.created_at)).toLocaleDateString()}{" "}
        </span>
      </FlexWrapper>
      <FlexWrapper className="flex-col w-[50dvw]">
        <FlexWrapper className="">
          {PROFILE_INPUTS.map((fld, i) => (
            <InputField
              // biome-ignore lint/suspicious/noArrayIndexKey:  array is not going to be changed
              key={i}
              type="text"
              placeholder={data?.profile[fld]}
              isDisabled={!isCurrentProfile} // TODO: DON'T FORGET TO FIX THIS
            />
          ))}
        </FlexWrapper>
        <FlexWrapper className="w-full">
          {PROFILE_SELECTS.map((select, i) => (
            <MySelection
              // biome-ignore lint/suspicious/noArrayIndexKey: array is not going to be changed
              key={i}
              placeholder={additionalData?.user[select].name}
              className="h-10 w-full max-w-140"
              isDisabled={!isCurrentProfile}
            />
          ))}
        </FlexWrapper>
        {isCurrentProfile && (
          <FlexWrapper className="justify-end mt-3 gap-2">
            <CommonButton className="bg-transparent border-(--main-gray-dark) text-(--main-gray-dark) hover:text-white">
              VERIFY EMAIL
            </CommonButton>
            <CommonButton>UPDATE</CommonButton>
          </FlexWrapper>
        )}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default EmployeeProfilePage;
