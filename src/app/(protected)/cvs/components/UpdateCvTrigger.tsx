import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import type { CvData } from "@/types";
import type { DialogProps } from "../../../../components/common/Dialog/Dialog";
import CvDialog from "./CvDialog";

// FIXME: вынести в gql папку
// gql/
//    mutation/
//      cvs/
//    queries/
//      cvs/
export const UPDATE_CV = gql`
mutation updateCv($input: UpdateCvInput!) {
  updateCv(cv: $input) {
    id
    name
    education
    description
  }
}
`;

interface Props extends Partial<CvData>, Partial<DialogProps> {}

function UpdateCvTrigger({
  id,
  name,
  education,
  description,
  open,
  setOpen,
}: Props) {
  const [updateCv, { loading, error }] = useMutation(UPDATE_CV);

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);
    try {
      updateCv({
        variables: {
          input: {
            cvId: id,
            name: formData.get("Name"),
            education: formData.get("Education"),
            description: formData.get("Description"),
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <CvDialog
      defaultNameValue={name}
      defaultEducationValue={education}
      defaultDescriptionValue={description}
      handleSubmit={handleUpdate}
      action="UPDATE"
      dialogTitle="Update CV"
      open={open}
      setOpen={setOpen}
    />
  );
}

export default UpdateCvTrigger;
