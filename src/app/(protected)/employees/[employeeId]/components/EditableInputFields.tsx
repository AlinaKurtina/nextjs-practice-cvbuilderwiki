"use client";

import { useState } from "react";
import InputField from "@/components/common/InputField";
import type { Profile } from "@/types";

interface Props {
  isCurrentProfile: boolean;
  profileData: Profile;
}

function EditableInputFields({ isCurrentProfile, profileData }: Props) {
  const [firstName, setFirstName] = useState(profileData.first_name ?? "");
  const [lastName, setLastName] = useState(profileData.last_name ?? "");

  return (
    <>
      <InputField
        type="text"
        name="first_name"
        placeholder={profileData.first_name}
        isDisabled={!isCurrentProfile}
        defaultValue={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        minLength={2}
        required={true}
        label="First Name"
      />
      <InputField
        type="text"
        name="last_name"
        placeholder={profileData.last_name}
        isDisabled={!isCurrentProfile}
        defaultValue={lastName}
        onChange={(e) => setLastName(e.target.value)}
        minLength={2}
        required={true}
        label="Last Name"
      />
    </>
  );
}

export default EditableInputFields;
