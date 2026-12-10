import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import InputField from "@/components/common/InputField";
import Loader from "@/components/common/Loader";
import TextField from "@/components/common/TextField";
import { getCurrentUserId } from "@/lib/utils";
import AddButton from "../../components/Dialog/AddButton";
import MyDialog from "../../components/Dialog/Dialog";

const CREATE_CV = gql`
mutation createCv($input: CreateCvInput!) {
  createCv(cv: $input) {
    id
    name
  }
}
`;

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
      <MyDialog
        buttonTrigger={<AddButton item="CV" className="text-(--main-red)" />}
        action="CREATE"
        dialogTitle="Create CV"
        handleSubmit={handleCreate}
      >
        <InputField name="Name" type="text" placeholder="Name" />
        <InputField name="Education" type="text" placeholder="Education" />
        <TextField name="Description" placeholder="Description" />
      </MyDialog>
    </>
  );
}

export default CreateCvTrigger;
