"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import type { SubmitEvent } from "react";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import TextField from "@/components/common/TextField";
import { UPDATE_CV } from "@/gql/mutations/cvs/mutations";
import { GET_CV_DETAILS } from "@/gql/queries/cvs/queries";

function CvDetailsPage() {
  const params = useParams();
  const { data, loading, error } = useQuery(GET_CV_DETAILS, {
    variables: {
      input: params.cvId,
    },
  });
  const [updateCv] = useMutation(UPDATE_CV);

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);

    updateCv({
      variables: {
        input: {
          cvId: params.cvId,
          name: formData.get("Name"),
          education: formData.get("Education"),
          description: formData.get("Description"),
        },
      },
    });
  }

  if (loading) return <Loader />;

  return (
    <FlexWrapper className="w-full">
      {error && <ErrorSpan errorMessage={error.message} />}
      <form
        className="w-full flex flex-col items-center gap-5"
        onSubmit={handleUpdate}
      >
        <InputField
          name="Name"
          type="text"
          placeholder="Name"
          defaultValue={data?.cv.name ?? "No name provided"}
          error={error}
        />
        <InputField
          name="Education"
          type="text"
          placeholder="Education"
          defaultValue={data?.cv.education ?? "No education provided"}
          error={error}
        />
        <TextField
          name="Description"
          placeholder="Description"
          defaultValue={data?.cv.description ?? "No description provided"}
          error={error?.message}
        />
        <CommonButton className="ml-[35dvw]" type="submit">
          UPDATE
        </CommonButton>
      </form>
    </FlexWrapper>
  );
}

export default CvDetailsPage;
