import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import type { DialogProps } from "../../../../../../components/common/Dialog/Dialog";
import useLanguagesData, {
  ALL_PROFICIENCY_LEVELS,
} from "../hooks/useLanguagesData";
import { GET_USER_LANGUAGES } from "../page";

const UPDATE_PROFILE_LANGUAGE: TypedDocumentNode = gql`
mutation updateProfileLanguage($input: UpdateProfileLanguageInput!) {
  updateProfileLanguage(language: $input) {
    id
  }
}
`;

interface Props extends Partial<DialogProps> {
  langName: string;
}

function UpdateProfileLanguage({ langName, open, setOpen }: Props) {
  const { currentUserId } = useLanguagesData();
  const [updateProfileLanguage, { loading, error }] = useMutation(
    UPDATE_PROFILE_LANGUAGE,
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
  );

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

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        selectionItemsValues={ALL_PROFICIENCY_LEVELS}
        dialogTitle="Update languages"
        item={langName}
        itemValue="Language Proficiency"
        selectionItems={[]}
        action="UPDATE"
        setOpen={setOpen}
        open={open}
        isForUpdate={true}
        handleAdd={handleUpdate}
      />
    </>
  );
}

export default UpdateProfileLanguage;
