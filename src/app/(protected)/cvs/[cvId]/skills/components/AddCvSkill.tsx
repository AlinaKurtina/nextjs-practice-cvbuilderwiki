import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import useSkillData, {
  ALL_MASTERY_LEVELS,
} from "@/app/(protected)/employees/[employeeId]/skills/hooks/useSkillData";
import AddDialogTrigger from "@/components/common/Dialog/AddDialogTrigger";
import ErrorSpan from "@/components/common/ErrorSpan";
import { ADD_CV_SKILL } from "@/gql/mutations/cvs/mutations";
import type { idType } from "@/types";
import { GET_CV_SKILLS } from "../page";

interface Props {
  id: idType;
}

function AddCvSkill({ id }: Props) {
  const { availableCvSkills, categoryBySkillArr } = useSkillData({ cvId: id });
  const [addCvSkill, { loading, error }] = useMutation(ADD_CV_SKILL, {
    refetchQueries: [GET_CV_SKILLS],
  });

  function handleAddSkill(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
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
  }

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        item="Skill"
        itemValue="Skill Mastery"
        dialogTitle="Add skill"
        selectionItems={availableCvSkills}
        selectionItemsValues={ALL_MASTERY_LEVELS}
        handleAdd={handleAddSkill}
        action="ADD"
        isLoading={loading}
        error={error?.message}
      />
    </>
  );
}

export default AddCvSkill;
