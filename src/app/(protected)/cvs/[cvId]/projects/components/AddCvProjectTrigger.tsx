"use client";

import { useMutation } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import AddButton from "@/components/common/Dialog/AddButton";
import { ADD_CV_PROJECT } from "@/gql/mutations/cvs/mutations";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import { extractByKey } from "@/lib/utils";
import type { ProjectData } from "@/types";
import usePositionsData from "../hooks/usePositionsData";
import useProjectData from "../hooks/useProjectData";
import { normalizeResps } from "../utils";
import CvProjectDialog from "./CvProjectDialog";

interface Props {
  projects: ProjectData[];
}

function AddCvProjectTrigger({ projects }: Props) {
  const [addCvProject, { loading, error }] = useMutation(ADD_CV_PROJECT, {
    refetchQueries: [GET_ALL_CV_PROJECTS, GET_USER_CV_PROJECTS],
  });
  const { positions, positionsLoading } = usePositionsData();
  const params = useParams();
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null,
  );
  const { findByName } = useProjectData();

  function handleProjectSelection(value: string) {
    const selectedProjectData = findByName(value);
    setSelectedProject(selectedProjectData);
  }

  function handleAdd(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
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
  }

  return (
    <CvProjectDialog
      dialogTitle="Add project"
      action="ADD"
      buttonTrigger={
        <AddButton item="PROJECT" className="text-button-primary" />
      }
      handleSubmit={handleAdd}
      projects={extractByKey(projects, "name") as string[]}
      isForUpdate={false}
      domain={selectedProject?.domain ?? "Domain"}
      description={selectedProject?.description ?? "Description"}
      environment={selectedProject?.environment ?? "Environment"}
      roles={positions}
      isLoading={loading || positionsLoading}
      handleProjectSelection={handleProjectSelection}
      error={error?.message}
      start_date={selectedProject?.start_date}
      end_date={selectedProject?.end_date}
    />
  );
}

export default AddCvProjectTrigger;
