import { useMutation } from "@apollo/client/react";
import { useParams } from "next/navigation";
import type { SubmitEvent } from "react";
import type { UpdateSkillProps } from "@/app/(protected)/employees/[employeeId]/skills/components/UpdateProfileSkill";
import useSkillData, {
  ALL_MASTERY_LEVELS,
} from "@/app/(protected)/employees/[employeeId]/skills/hooks/useSkillData";
import AddDialogTrigger from "@/components/common/Dialog/AddDialogTrigger";
import { UPDATE_CV_SKILL } from "@/gql/mutations/cvs/mutations";

function UpdateCvSkill({ skillName, open, setOpen }: UpdateSkillProps) {
  const params = useParams();
  const cvId = params.cvId;
  const [updateCvSkill, { loading, error }] = useMutation(UPDATE_CV_SKILL);
  const { categoryBySkillArr } = useSkillData();

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);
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
  }

  return (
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
      error={error?.message}
    />
  );
}

export default UpdateCvSkill;
