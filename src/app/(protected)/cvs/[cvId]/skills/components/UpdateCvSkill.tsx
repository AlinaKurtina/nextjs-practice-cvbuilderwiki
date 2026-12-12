import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useParams } from "next/navigation";
import type { SubmitEvent } from "react";
import AddDialogTrigger from "@/app/(protected)/employees/[employeeId]/components/Dialog/AddDialogTrigger";
import type { UpdateSkillProps } from "@/app/(protected)/employees/[employeeId]/skills/components/UpdateProfileSkill";
import useSkillData, {
  ALL_MASTERY_LEVELS,
} from "@/app/(protected)/employees/[employeeId]/skills/hooks/useSkillData";
import ErrorSpan from "@/components/common/ErrorSpan";

const UPDATE_CV_SKILL = gql`
mutation updateCvSkill($input: UpdateCvSkillInput!) {
  updateCvSkill(skill: $input) {
    id
    skills {
      name
      categoryId
    }
  }
}
`;

function UpdateCvSkill({ skillName, open, setOpen }: UpdateSkillProps) {
  const params = useParams();
  const cvId = params.cvId;
  const [updateCvSkill, { loading, error }] = useMutation(UPDATE_CV_SKILL);
  const { categoryBySkillArr } = useSkillData();

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);
    try {
      updateCvSkill({
        variables: {
          input: {
            cvId: cvId,
            name: skillName,
            categoryId: categoryBySkillArr[skillName],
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
        selectionItems={[]}
        selectionItemsValues={ALL_MASTERY_LEVELS}
        dialogTitle="Update skill"
        item={skillName}
        itemValue="Skill mastery"
        action="UPDATE"
        isForUpdate={true}
        isLoading={loading}
        setOpen={setOpen}
        open={open}
        handleAdd={handleUpdate}
      />
    </>
  );
}

export default UpdateCvSkill;
