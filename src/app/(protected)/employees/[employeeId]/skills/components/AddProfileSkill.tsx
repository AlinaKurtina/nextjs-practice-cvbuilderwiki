import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { ADD_PROFILE_SKILL } from "@/gql/mutations/skills/mutations";
import { GET_USER_SKILLS } from "@/gql/queries/skills/queries";
import type { SkillData } from "@/types";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import useSkillData, { ALL_MASTERY_LEVELS } from "../hooks/useSkillData";

function AddProfileSkill() {
  const { currentUserId, categoryBySkillArr, availableSkills } = useSkillData();
  const [addProfileSkill, { loading, error }] = useMutation(ADD_PROFILE_SKILL, {
    refetchQueries: [GET_USER_SKILLS],
  });

  function handleAddSkill(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addProfileSkill({
      variables: {
        input: {
          userId: currentUserId,
          name: formData.get("skills"),
          categoryId: categoryBySkillArr[formData.get("skills") as string],
          mastery: formData.get("skill mastery"),
        },
      },
    });
  }

  return (
    <AddDialogTrigger
      item="Skills"
      itemValue="Skill Mastery"
      dialogTitle="Add skill"
      selectionItems={
        availableSkills?.map((skill: SkillData) => skill.name) ?? []
      }
      selectionItemsValues={ALL_MASTERY_LEVELS}
      handleAdd={handleAddSkill}
      action="ADD"
      error={error?.message}
      isLoading={loading}
    />
  );
}

export default AddProfileSkill;
