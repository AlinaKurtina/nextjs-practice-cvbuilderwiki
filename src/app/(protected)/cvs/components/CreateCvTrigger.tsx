import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import { CREATE_CV } from "@/gql/mutations/cvs/mutations";
import { getCurrentUserId } from "@/lib/utils";
import CvDialog from "./CvDialog";

function CreateCvTrigger() {
  const [createCv, { loading, error }] = useMutation(CREATE_CV);

  function handleCreate(e: SubmitEvent<HTMLFormElement>) {
    const { currentUserId } = getCurrentUserId();
    const formData = new FormData(e.currentTarget);
    try {
      createCv({
        variables: {
          input: {
            name: formData.get("Name"),
            education: formData.get("Education"),
            description: formData.get("Description"),
            userId: currentUserId,
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      {loading && <Loader />}
      {error && <ErrorSpan errorMessage={error.message} />}
      <CvDialog
        handleSubmit={handleCreate}
        dialogTitle="Create CV"
        action="CREATE"
      />
    </>
  );
}

export default CreateCvTrigger;
