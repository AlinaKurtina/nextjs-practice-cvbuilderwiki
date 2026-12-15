import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import type { DialogProps } from "../../../../../../components/common/Dialog/Dialog";
import useSkillData, { ALL_MASTERY_LEVELS } from "../hooks/useSkillData";
import { GET_USER_SKILLS } from "../page";

const UPDATE_PROFILE_SKILL: TypedDocumentNode = gql`
mutation updateProfileSkill($input: UpdateProfileSkillInput!) {
  updateProfileSkill(skill: $input) {
    id
  }
}
`;

export interface UpdateSkillProps extends Partial<DialogProps> {
  skillName: string;
}

function UpdateProfileSkill({ skillName, open, setOpen }: UpdateSkillProps) {
  const { currentUserId, categoryBySkillArr } = useSkillData();
  const [updateProfileSkill, { loading, error }] = useMutation(
    UPDATE_PROFILE_SKILL,
    {
      refetchQueries: [GET_USER_SKILLS],
    },
  );
  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      updateProfileSkill({
        variables: {
          input: {
            userId: currentUserId,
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

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        selectionItemsValues={ALL_MASTERY_LEVELS}
        dialogTitle="Update skill"
        item={skillName}
        itemValue="Skill Mastery"
        selectionItems={[]}
        handleAdd={handleUpdate}
        action="UPDATE"
        setOpen={setOpen}
        open={open}
        isForUpdate={true}
      />
    </>
  );
}

export default UpdateProfileSkill;
