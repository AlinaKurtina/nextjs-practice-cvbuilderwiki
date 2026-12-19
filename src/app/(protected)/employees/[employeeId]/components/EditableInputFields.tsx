"use client";

import { useFormContext } from "react-hook-form";
import InputField from "@/components/common/InputField";
import type { Profile } from "@/types";

interface Props {
  isCurrentProfile: boolean;
  profileData: Profile;
}

function EditableInputFields({ isCurrentProfile, profileData }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <InputField
        type="text"
        placeholder={profileData.first_name}
        isDisabled={!isCurrentProfile}
        minLength={2}
        required={true}
        label="First Name"
        error={errors.first_name?.message as string}
        {...register("first_name", {
          required: "First name is required",
          minLength: { value: 2, message: "Minimum 2 characters" },
        })}
      />
      <InputField
        type="text"
        placeholder={profileData.last_name}
        isDisabled={!isCurrentProfile}
        minLength={2}
        required={true}
        label="Last Name"
        error={errors.first_name?.message as string}
        {...register("last_name", {
          required: "Last name is required",
          minLength: { value: 2, message: "Minimum 2 characters" },
        })}
      />
    </>
  );
}

export default EditableInputFields;
