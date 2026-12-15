import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import { getCurrentUserId } from "@/lib/utils";
import RemoveButton from "../../../../../../components/common/Dialog/RemoveButton";
import { GET_USER_SKILLS } from "../page";
import { useSkillsStore } from "../stores";

export const DELETE_PROFILE_SKILL = gql`
mutation deleteProfileSkill($input: DeleteProfileSkillInput!) {
  deleteProfileSkill(skill: $input) {
    id
    full_name
    skills {
      name
    }
  }
}
`;

function RemoveProfileSkill() {
  const { areSelectable, selectedItems, setSelectable, clearSelection } =
    useSkillsStore();
  const skillCount = selectedItems.length;
  const { currentUserId } = getCurrentUserId();
  const [deleteProfileSkill, { loading, error }] = useMutation(
    DELETE_PROFILE_SKILL,
    {
      refetchQueries: [GET_USER_SKILLS],
    },
  );

  function handleRemove(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      deleteProfileSkill({
        variables: {
          input: {
            userId: currentUserId,
            name: selectedItems,
          },
        },
      });
      clearSelection();
    } catch (err) {
      console.log(err);
    }
  }

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <RemoveButton
        count={skillCount}
        item="Skills"
        dialogTitle="Remove skills"
        areSelectable={areSelectable}
        setSelectable={setSelectable}
        handleSubmit={handleRemove}
        isDisabled={skillCount === 0}
      />
    </>
  );
}

export default RemoveProfileSkill;
