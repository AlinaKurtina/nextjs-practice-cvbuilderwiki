import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import AddButton from "@/app/(protected)/employees/[employeeId]/components/Dialog/AddButton";
import MyDialog from "@/app/(protected)/employees/[employeeId]/components/Dialog/Dialog";
import DatePickerField from "@/components/common/DatePickerField";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import MultiSelectField from "@/components/common/MultiSelectField";
import MySelection from "@/components/common/Selection";
import TextField from "@/components/common/TextField";
import { Field } from "@/components/ui/field";
import { extractByKey } from "@/lib/utils";
import type { ProjectData } from "@/types";

const ADD_CV_PROJECT = gql`
mutation addCvProject($input: AddCvProjectInput!) {
  addCvProject(project: $input) {
    id
    projects {
      name
      description
      domain
      start_date
      end_date
      environment
      roles
      responsibilities
    }
  }
}
`;

const POSITIONS: TypedDocumentNode = gql`
query positions($input: SearchPaginationInput) {
  positions(params: $input) {
    items {
      id
      name
    }
  }
}
`;

interface Props {
  projects: ProjectData[];
}

function AddCvProjectTrigger({ projects }: Props) {
  const [addCvProject, { loading, error }] = useMutation(ADD_CV_PROJECT);
  const {
    data,
    loading: positionsLoading,
    error: positionsError,
  } = useQuery(POSITIONS);
  const params = useParams();
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null,
  );

  function handleProjectSelection(value: string) {
    const selectedProjectData =
      projects?.find((pj: ProjectData) => pj.name === value) ?? null;
    setSelectedProject(selectedProjectData);
  }

  function handleAdd(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const respNormalized = String(formData.get("responsibilities"))
      .split(",")
      .map((resp: string) => resp.trim());
    try {
      addCvProject({
        variables: {
          input: {
            cvId: params.cvId,
            projectId: 2,
            start_date: formData.get("start_date"),
            end_date: formData.get("end_date"),
            roles: formData.get("roles"),
            responsibilities: respNormalized,
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <MyDialog
      dialogTitle="Add project"
      action="ADD"
      isLoading={loading}
      handleSubmit={handleAdd}
      buttonTrigger={<AddButton item="PROJECT" className="text-(--main-red)" />}
    >
      <FlexWrapper className="flex-col">
        <FlexWrapper className="items-center gap-2">
          <Field>
            <MySelection
              selectionItems={extractByKey(projects, "name") as string[]}
              placeholder="Name"
              name="Name"
              onValueChange={handleProjectSelection}
            />
          </Field>
          <Field key={selectedProject?.domain ?? "domain"}>
            <InputField
              isDisabled={true}
              defaultValue={selectedProject?.domain}
              placeholder="Domain"
              type="text"
            />
          </Field>
        </FlexWrapper>
        <FlexWrapper className="items-center gap-2">
          <Field>
            <DatePickerField name="start_date" placeholder="Start Date" />
          </Field>
          <Field>
            <DatePickerField name="end_date" placeholder="End Date" />
          </Field>
        </FlexWrapper>
      </FlexWrapper>
      <FlexWrapper className="flex-col">
        <Field key={selectedProject?.description ?? "desc"}>
          <TextField
            name="description"
            placeholder="Description"
            defaultValue={selectedProject?.description}
            isDisabled={true}
          />
        </Field>
        <Field key={selectedProject?.environment ?? "env"}>
          <MySelection
            selectionItems={[]}
            isDisabled={true}
            name="environment"
            placeholder="Environment"
            value={selectedProject?.environment}
          />
        </Field>
        <Field>
          <MultiSelectField
            name="roles"
            placeholder="Roles"
            items={extractByKey(data?.positions.items, "name") as string[]}
          />
        </Field>
        <Field>
          <InputField
            name="responsibilities"
            placeholder="Responsibilities"
            type="text"
          />
        </Field>
      </FlexWrapper>
    </MyDialog>
  );
}

export default AddCvProjectTrigger;
