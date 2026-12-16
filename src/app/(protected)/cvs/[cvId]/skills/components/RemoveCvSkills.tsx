import { useMutation } from "@apollo/client/react";
import { useSkillsStore } from "@/app/(protected)/employees/[employeeId]/skills/stores";
import RemoveButton from "@/components/common/Dialog/RemoveButton";
import { DELETE_CV_SKILL } from "@/gql/mutations/cvs/mutations";
import type { idType } from "@/types";

interface Props {
  id: idType;
}

function RemoveCvSkills({ id }: Props) {
  const {
    areSelectable,
    setSelectable,
    selectedItemsCount,
    selectedItems,
    clearSelection,
  } = useSkillsStore();
  const [deleteCvSkill, { error, loading }] = useMutation(DELETE_CV_SKILL);

  function handleDelete() {
    deleteCvSkill({
      variables: {
        input: {
          cvId: id,
          name: selectedItems,
        },
      },
    });
    clearSelection();
  }
  
  return (
    <RemoveButton
      setSelectable={setSelectable}
      areSelectable={areSelectable}
      count={selectedItemsCount}
      item="skills"
      handleSubmit={handleDelete}
      dialogTitle="Remove skills"
      isLoading={loading}
      error={error?.message}
    />
  );
}

export default RemoveCvSkills;
