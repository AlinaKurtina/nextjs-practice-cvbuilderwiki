"use client";

import { useMutation } from "@apollo/client/react";
import { useParams, useRouter } from "next/navigation";
import type { SubmitEvent } from "react";
import MyDialog, { type DialogProps } from "@/components/common/Dialog/Dialog";
import { REMOVE_CV_PROJECT } from "@/gql/mutations/cvs/mutations";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import useProjectData from "../hooks/useProjectData";

interface Props extends Partial<DialogProps> {
  name: string;
}

function RemoveCvProject({ name, open, setOpen }: Props) {
  const router = useRouter();
  const [deleteProject, { loading, error }] = useMutation(REMOVE_CV_PROJECT, {
    refetchQueries: [GET_ALL_CV_PROJECTS, GET_USER_CV_PROJECTS],
    onCompleted: () => {
      router.refresh();
      setOpen?.(false);
    },
  });
  const { findByName } = useProjectData();
  const currentProjectData = findByName(name);
  const params = useParams();

  function handleDelete(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    deleteProject({
      variables: {
        input: {
          cvId: params.cvId,
          projectId: currentProjectData?.id,
        },
      },
    });
  }

  return (
    <MyDialog
      action="CONFIRM"
      dialogTitle="Remove CV project"
      handleSubmit={handleDelete}
      isLoading={loading}
      open={open}
      setOpen={setOpen}
      error={error?.message}
    >
      <span>
        Are you sure you want to remove project <strong>{name}</strong>?
      </span>
    </MyDialog>
  );
}

export default RemoveCvProject;
