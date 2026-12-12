import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { ParamValue } from "next/dist/server/request/params";
import type { SubmitEvent } from "react";
import AddDialogTrigger from "@/app/(protected)/employees/[employeeId]/components/Dialog/AddDialogTrigger";
import useSkillData, {
  ALL_MASTERY_LEVELS,
} from "@/app/(protected)/employees/[employeeId]/skills/hooks/useSkillData";
import type { idType } from "@/types";
import ErrorSpan from "@/components/common/ErrorSpan";

const ADD_CV_SKILL = gql`
mutation addCvSkill($input: AddCvSkillInput!) {
  addCvSkill(skill: $input) {
    id
  }
}
`;

export interface CvId {
  id: ParamValue | idType;
}

function AddCvSkill({ id }: CvId) {
  const { availableCvSkills, categoryBySkillArr } = useSkillData({ cvId: id });
  const [addCvSkill, { loading, error }] = useMutation(ADD_CV_SKILL);

  function handleAddSkill(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      addCvSkill({
        variables: {
          input: {
            cvId: id,
            name: formData.get("skill"),
            categoryId: categoryBySkillArr[formData.get("skill") as string],
            mastery: formData.get("skill mastery"),
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        item="Skill"
        itemValue="Skill Mastery"
        dialogTitle="Add skill"
        selectionItems={availableCvSkills}
        selectionItemsValues={ALL_MASTERY_LEVELS} // FIXME: I DON'T THINK ALL MASTERY LEVELS SHOULD BE AVAILABLE FOE SELECTION...
        handleAdd={handleAddSkill}
        action="ADD"
      />
    </>
  );
}

export default AddCvSkill;
