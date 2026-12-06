import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import MySelection from "@/components/common/Selection";
import type { Distribution } from "@/types";
import type { ProfileFormProps } from "./EditableFieldsForm";

const DEPARTMENTS: TypedDocumentNode = gql`
query departments {
  departments {
    items {
      name
    }
  }
}`;

const POSITIONS: TypedDocumentNode = gql`
query positions($input: SearchPaginationInput!) {
  positions(params: $input) {
    items {
      name
    }
  }
}
`;

function EditableSelects({
  additionalData,
  isCurrentProfile,
}: Partial<ProfileFormProps>) {
  const { data: departments } = useQuery(DEPARTMENTS);
  const { data: positions } = useQuery(POSITIONS, {
    variables: {
      input: {
        search: "",
        sort_order: "",
        sort_by: "",
        page: 1,
        limit: 50,
      },
    },
  });

  const dist: Distribution = {
    department: departments?.departments.items.map(
      (item: { name: string }) => item.name,
    ),
    position: positions?.positions.items.map(
      (item: { name: string }) => item.name,
    ),
  };

  const [newDepartment, setNewDepartment] = useState<string | null>(
    additionalData?.user.department?.name ?? null,
  );
  const [newPosition, setNewPosition] = useState<string | null>(
    additionalData?.user.position?.name ?? null,
  );

  function handleDepartmentSelection(value: string | null) {
    setNewDepartment(value);
  }

  function handlePositionSelection(value: string | null) {
    setNewPosition(value);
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
