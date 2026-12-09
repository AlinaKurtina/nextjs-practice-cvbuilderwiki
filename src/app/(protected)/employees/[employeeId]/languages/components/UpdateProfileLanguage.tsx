import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import AddDialogTrigger from "../../components/Dialog/AddDialogTrigger";
import type { DialogProps } from "../../components/Dialog/Dialog";
import useLanguagesData, {
  ALL_PROFICIENCY_LEVELS,
} from "../hooks/useLanguagesData";
import { GET_USER_LANGUAGES } from "../page";
import { SubmitEvent } from "react";
import { input } from "@testing-library/user-event/dist/cjs/event/input.js";

const UPDATE_PROFILE_LANGUAGE: TypedDocumentNode = gql`
mutation updateProfileLanguage($input: UpdateProfileLanguageInput!) {
  updateProfileLanguage(language: $input) {
    id
  }
}
`;

interface Props extends DialogProps {
  langName: string;
}

function UpdateProfileLanguage({ langName, open, setOpen }: Props) {
  const { currentUserId } = useLanguagesData();
  const [updateProfileLanguage] = useMutation(UPDATE_PROFILE_LANGUAGE, {
    refetchQueries: [GET_USER_LANGUAGES],
  });

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      updateProfileLanguage({
        variables: {
          input: {
            userId: currentUserId,
            name: langName,
            proficiency: formData.get("language proficiency"),
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <AddDialogTrigger
      selectionItemsValues={ALL_PROFICIENCY_LEVELS}
      dialogTitle="Update languages"
      item={langName}
      isDisabled={true}
      itemValue="Language Proficiency"
      selectionItems={[]}
      action="UPDATE"
      setOpen={setOpen}
      open={open}
      isForUpdate={true}
      handleAdd={handleUpdate}
    />
  );
}

export default UpdateProfileLanguage;
