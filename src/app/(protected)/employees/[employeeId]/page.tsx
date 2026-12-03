"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import MySelection from "@/components/common/Selection";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";

const PROFILE_INPUTS = ["first_name", "last_name"];
const PROFILE_SELECTS = ["Department", "Position"];

const PROFILE_QUERY: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    avatar
    first_name
    last_name
    email
    full_name
    created_at
  }
}
`;

function EmployeeProfilePage() {
  const params = useParams();
  const { data, loading, error } = useQuery(PROFILE_QUERY, {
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
      <AvatarWithFallback
        avatar={data?.profile.avatar}
        firstName={data?.profile.first_name}
        className="size-40"
      />
      <h3 className="text-2xl">{data?.profile.full_name}</h3>
      <FlexWrapper className="flex-col items-center">
        <span className="text-black/60">
          {data?.profile.email ?? "No email available"}
        </span>
        <span>A member since /date/ </span>
      </FlexWrapper>
      <FlexWrapper className="flex-col w-[50dvw]">
        <FlexWrapper className="">
          {PROFILE_INPUTS.map((fld, i) => (
            <InputField
              // biome-ignore lint/suspicious/noArrayIndexKey:  array is not going to be changed
              key={i}
              type="text"
              placeholder={data?.profile[fld]}
              isDisabled={true} // TODO: DON'T FORGET TO FIX THIS
            />
          ))}
        </FlexWrapper>
        <FlexWrapper className="w-full">
          {PROFILE_SELECTS.map((select, i) => (
            <MySelection
              // biome-ignore lint/suspicious/noArrayIndexKey: array is not going to be changed
              key={i}
              placeholder={select}
              className="h-10 w-full max-w-140"
              isDisabled={true}
            />
          ))}
        </FlexWrapper>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default EmployeeProfilePage;
