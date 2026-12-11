"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import TextField from "@/components/common/TextField";

const GET_CV_DETAILS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    id
    name
    education
    description
  }
}
`;

function CvDetailsPage() {
  const params = useParams();
  const { data, loading, error } = useQuery(GET_CV_DETAILS, {
    variables: {
      input: params.cvId,
    },
  });

  if (loading) return <Loader />

  return (
    <FlexWrapper className="w-full">
      <form className="w-full flex flex-col items-center gap-5">
        <InputField
          name="Name"
          type="text"
          placeholder="Name"
          defaultValue={data?.cv.name ?? "No name provided"}
        />
        <InputField
          name="Education"
          type="text"
          placeholder="Education"
          defaultValue={data?.cv.education ?? "No education provided"}
        />
        <TextField
          name="Description"
          placeholder="Description"
          defaultValue={data?.cv.description ?? "No description provided"}
        />
        <CommonButton className="ml-[35dvw]" type="submit">
          UPDATE
        </CommonButton>
      </form>
    </FlexWrapper>
  );
}

export default CvDetailsPage;
