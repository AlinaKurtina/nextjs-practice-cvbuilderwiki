import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { UPDATE_CV } from "@/gql/mutations/cvs/mutations";
import type { CvData } from "@/types";
import type { DialogProps } from "../../../../components/common/Dialog/Dialog";
import CvDialog from "./CvDialog";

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
      error={error?.message}
      isLoading={loading}
    />
  );
}

export default UpdateCvTrigger;
