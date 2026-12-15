import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import useLanguagesData, { ALL_PROFICIENCY_LEVELS } from "../hooks/useLanguagesData";
import { GET_USER_LANGUAGES } from "../page";

const ADD_PROFILE_LANGUAGE: TypedDocumentNode = gql`
mutation addProfileLanguage($input: AddProfileLanguageInput!) {
  addProfileLanguage(language: $input) {
    full_name
    languages {
      name
    }
  }
}
`;

function AddProfileLanguage() {
  const [addProfileLanguage, { loading, error }] = useMutation(
    ADD_PROFILE_LANGUAGE,
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
  );
  const { availableLanguages, currentUserId } = useLanguagesData();

  function handleAddLanguage(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addProfileLanguage({
      variables: {
        input: {
          userId: currentUserId,
          name: formData.get("languages"),
          proficiency: formData.get("proficiency"),
        },
      },
    });
  }

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        dialogTitle="Add language"
        item="Languages"
        itemValue="Proficiency"
        selectionItems={availableLanguages as string[]}
        selectionItemsValues={ALL_PROFICIENCY_LEVELS}
        handleAdd={handleAddLanguage}
        action="ADD"
      />
    </>
  );
}

export default AddProfileLanguage;
