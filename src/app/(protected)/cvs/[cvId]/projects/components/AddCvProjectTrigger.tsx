import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import AddButton from "@/app/(protected)/employees/[employeeId]/components/Dialog/AddButton";
import { extractByKey } from "@/lib/utils";
import type { ProjectData } from "@/types";
import { normalizeResps } from "../utils";
import CvProjectDialog from "./CvProjectDialog";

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
    try {
      addCvProject({
        variables: {
          input: {
            cvId: params.cvId,
            projectId: selectedProject?.id,
            start_date: formData.get("start_date"),
            end_date: formData.get("end_date"),
            roles: formData.get("roles"),
            responsibilities: normalizeResps(formData.get("responsibilities")),
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <CvProjectDialog
      dialogTitle="Add project"
      action="ADD"
      buttonTrigger={<AddButton item="PROJECT" className="text-(--main-red)" />}
      handleSubmit={handleAdd}
      projects={extractByKey(projects, "name") as string[]}
      isForUpdate={false}
      domain={selectedProject?.domain ?? "Domain"}
      description={selectedProject?.description ?? "Description"}
      environment={selectedProject?.environment ?? "Environment"}
      roles={extractByKey(data?.positions.item, "name")}
      isLoading={loading || positionsLoading}
      handleProjectSelection={handleProjectSelection}
    />
  );
}

export default AddCvProjectTrigger;
