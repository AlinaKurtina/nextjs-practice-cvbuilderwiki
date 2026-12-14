import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useParams } from "next/navigation";
import type { SubmitEvent } from "react";
import MyDialog, {
  type DialogProps,
} from "@/app/(protected)/employees/[employeeId]/components/Dialog/Dialog";
import useProjectData, {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "../hooks/useProjectData";

const REMOVE_CV_PROJECT = gql`
mutation removeCvProject($input: RemoveCvProjectInput!) {
  removeCvProject(project: $input) {
    id
    projects {
      id
      name
    }
  }
}
`;

interface Props extends Partial<DialogProps> {
  name: string;
}

function RemoveCvProject({ name, open, setOpen }: Props) {
  const [deleteProject, { loading, error }] = useMutation(REMOVE_CV_PROJECT, {
    refetchQueries: [GET_ALL_CV_PROJECTS, GET_USER_CV_PROJECTS],
  });
  const { findByName } = useProjectData();
  const currentProjectData = findByName(name);
  const params = useParams();

  function handleDelete(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      deleteProject({
        variables: {
          input: {
            cvId: params.cvId,
            projectId: currentProjectData?.id,
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <MyDialog
      action="CONFIRM"
      dialogTitle="Remove CV project"
      handleSubmit={handleDelete}
      isLoading={loading}
      open={open}
      setOpen={setOpen}
    >
      <span>
        Are you sure you want to remove project <strong>{name}</strong>?
      </span>
    </MyDialog>
  );
}

export default RemoveCvProject;
