import { useMutation } from "@apollo/client/react";
import { useParams } from "next/navigation";
import type { SubmitEvent } from "react";
import type { DialogProps } from "@/components/common/Dialog/Dialog";
import { UPDATE_CV_PROJECT } from "@/gql/mutations/cvs/mutations";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import type { idType } from "@/types";
import usePositionsData from "../hooks/usePositionsData";
import useProjectData from "../hooks/useProjectData";
import { normalizeResps } from "../utils";
import CvProjectDialog from "./CvProjectDialog";

interface Props extends Partial<DialogProps> {
  name: string;
}

function UpdateCvProjectTrigger({ name, open, setOpen }: Props) {
  const [updateCvProject, { loading, error }] = useMutation(UPDATE_CV_PROJECT, {
    refetchQueries: [GET_ALL_CV_PROJECTS, GET_USER_CV_PROJECTS],
  });
  const params = useParams();
  const { findByName } = useProjectData(
    undefined,
    (params.cvId as idType) ?? "",
  );
  const currentProjectData = findByName(name);
  const { positions } = usePositionsData();

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      updateCvProject({
        variables: {
          input: {
            cvId: params.cvId,
            projectId: currentProjectData?.id,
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
      isForUpdate={true}
      dialogTitle="Update project"
      action="UPDATE"
      handleSubmit={handleUpdate}
      isLoading={loading}
      name={name}
      domain={currentProjectData?.domain}
      environment={currentProjectData?.environment}
      start_date={currentProjectData?.start_date}
      end_date={currentProjectData?.end_date}
      responsibilities={currentProjectData?.responsibilities}
      description={currentProjectData?.description}
      roles={positions}
      open={open}
      setOpen={setOpen}
      error={error?.message}
    />
  );
}

export default UpdateCvProjectTrigger;
