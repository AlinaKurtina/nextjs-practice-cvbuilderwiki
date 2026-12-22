import { useQuery } from "@apollo/client/react";
import type { ResultOf } from "@graphql-typed-document-node/core";
import { useState } from "react";
import usePositionsData from "@/app/(protected)/cvs/[cvId]/projects/hooks/usePositionsData";
import FlexWrapper from "@/components/common/FlexWrapper";
import MySelection from "@/components/common/Selection";
import { DEPARTMENTS } from "@/gql/queries/departments/queries";
import type { USER_DETAILS_QUERY } from "@/gql/queries/employees/queries";
import type { Distribution } from "@/types";
import { toast } from "@/components/ui/toast";

interface Props {
  additionalData: ResultOf<typeof USER_DETAILS_QUERY> | undefined;
  isCurrentProfile: boolean;
}

function EditableSelects({ additionalData, isCurrentProfile }: Props) {
  const { data: departments } = useQuery(DEPARTMENTS);
  const { positions } = usePositionsData();

  const dist: Distribution = {
    department: departments?.departments.items.map(
      (item: { name: string }) => item.name,
    ),
    position: positions as string[],
  };

  const [newDepartment, setNewDepartment] = useState<string | null>(
    additionalData?.user.department?.name ?? null,
  );
  const [newPosition, setNewPosition] = useState<string | null>(
    additionalData?.user.position?.name ?? null,
  );

  function handleDepartmentSelection(value: string | null) {
    setNewDepartment(value);
    toast.add({
      type: "info",
      title: `Your assigned department is ${value}. We will notify you, when this feature will be available.`,
    });
  }

  function handlePositionSelection(value: string | null) {
    setNewPosition(value);
    toast.add({
      type: "info",
      title: `Your assigned position is ${value}. We will notify you, when this feature will be available.`,
    });
  }

  return (
    <FlexWrapper className="w-full gap-2">
      <MySelection
        placeholder={
          additionalData?.user.department?.name ?? "Department not assigned"
        }
        className="w-full max-w-140"
        isDisabled={!isCurrentProfile}
        // name="department"
        selectionItems={dist.department}
        onValueChange={handleDepartmentSelection}
        value={newDepartment}
        label="Department"
      />
      <MySelection
        placeholder={
          additionalData?.user.position?.name ?? "Position not assigned"
        }
        className="w-full max-w-140"
        isDisabled={!isCurrentProfile}
        // name="position"
        selectionItems={dist.position}
        onValueChange={handlePositionSelection}
        value={newPosition}
        label="Position"
      />
    </FlexWrapper>
  );
}

export default EditableSelects;
