import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import type { SkillData } from "@/types";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import useSkillData, { ALL_MASTERY_LEVELS } from "../hooks/useSkillData";
import { GET_USER_SKILLS } from "../page";

const ADD_PROFILE_SKILL: TypedDocumentNode = gql`
mutation addProfileSkill($input: AddProfileSkillInput!) {
  addProfileSkill(skill: $input) {
    skills {
      name
      mastery
    }
  }
}
`;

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

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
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
      />
    </>
  );
}

export default AddProfileSkill;
