"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import CommonButton from "@/components/common/CommonButton";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import TextField from "@/components/common/TextField";
import { UPDATE_CV } from "@/gql/mutations/cvs/mutations";
import { GET_CV_DETAILS } from "@/gql/queries/cvs/queries";
import type { idType } from "@/types";

interface CvDetailsFormFields {
  cvId?: idType;
  name: string;
  education: string;
  description: string;
}

function CvDetailsPage() {
  const params = useParams();
  const {
    data,
    loading,
    error: dataError,
  } = useQuery(GET_CV_DETAILS, {
    variables: {
      input: params.cvId,
    },
  });
  const [updateCv, { loading: updateLoading, error: updateError }] =
    useMutation(UPDATE_CV);

  const values = useMemo(
    () => ({
      name: data?.cv.name ?? "",
      education: data?.cv.education ?? "",
      description: data?.cv.description ?? "",
    }),
    [data],
  );
  const methods = useForm<CvDetailsFormFields>({
    values,
  });
  const {
    handleSubmit,
    register,
    formState: { isDirty, errors },
  } = methods;

  async function handleUpdate(formData: CvDetailsFormFields) {
    await updateCv({
      variables: {
        input: {
          cvId: params.cvId,
          name: formData.name,
          education: formData.education,
          description: formData.description,
        },
      },
    });
  }

  if (loading) return <Loader />;

  return (
    <FlexWrapper className="w-full">
      {(dataError || updateError) && (
        <ErrorSpan
          errorMessage={(dataError || updateError)?.message as string}
        />
      )}
      <FormProvider {...methods}>
        <form
          className="w-full flex flex-col items-center gap-5"
          onSubmit={handleSubmit(handleUpdate)}
        >
          <InputField
            type="text"
            placeholder="Name"
            error={errors.name?.message}
            required
            {...register("name", {
              required: "Name is required",
            })}
          />
          <InputField
            type="text"
            placeholder="Education"
            error={errors.education?.message}
            required
            {...register("education", {
              required: "Education is required",
            })}
          />
          <TextField
            placeholder="Description"
            error={errors.description?.message}
            required
            {...register("description", {
              required: "Description is required",
            })}
          />
          <CommonButton
            className="ml-[35dvw]"
            type="submit"
            disabled={!isDirty}
          >
            {updateLoading ? "UPDATING..." : "UPDATE"}
          </CommonButton>
        </form>
      </FormProvider>
    </FlexWrapper>
  );
}

export default CvDetailsPage;
