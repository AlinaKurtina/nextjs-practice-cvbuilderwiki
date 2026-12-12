import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import RemoveButton from "@/app/(protected)/employees/[employeeId]/components/Dialog/RemoveButton";
import { useSkillsStore } from "@/app/(protected)/employees/[employeeId]/skills/stores";
import ErrorSpan from "@/components/common/ErrorSpan";
import type { CvId } from "./AddCvSkill";
import { GET_CV_SKILLS } from "../page";

const DELETE_CV_SKILL = gql`
mutation deleteCvSkill($input: DeleteCvSkillInput!) {
  deleteCvSkill(skill: $input) {
    skills {
      name
      categoryId
    }
  }
}
`;

function RemoveCvSkills({ id }: CvId) {
  const {
    areSelectable,
    setSelectable,
    selectedItemsCount,
    selectedItems,
    clearSelection,
  } = useSkillsStore();
  const [deleteCvSkill, { error, loading }] = useMutation(DELETE_CV_SKILL);

  function handleDelete() {
    try {
      deleteCvSkill({
        variables: {
          input: {
            cvId: id,
            name: selectedItems,
          },
        },
      });
      clearSelection();
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <RemoveButton
        setSelectable={setSelectable}
        areSelectable={areSelectable}
        count={selectedItemsCount}
        item="skills"
        handleSubmit={handleDelete}
        dialogTitle="Remove skills"
      />
    </>
  );
}

export default RemoveCvSkills;
