import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { extractByKey, getCurrentUserId } from "@/lib/utils";
import AddDialogTrigger from "../../components/Dialog/AddDialogTrigger";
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
const GET_ALL_LANGUAGES: TypedDocumentNode = gql`
query languages($input: SearchPaginationInput) {
  languages(params: $input) {
    items {
      name
    }
  }
}
`;

const ALL_PROFICIENCY_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

function AddProfileLanguage() {
  const {
    data: langData,
    loading: langDataLoading,
    error: langError,
  } = useQuery(GET_ALL_LANGUAGES);
  const [addProfileLanguage, { loading, error }] =
    useMutation(ADD_PROFILE_LANGUAGE);
  const { currentUserId } = getCurrentUserId();
  const { data: userLanguages } = useQuery(GET_USER_LANGUAGES, {
    variables: {
      input: currentUserId,
    },
  });
  const languageData = extractByKey(langData?.languages.items, "name");
  const userLanguageData = extractByKey(
    userLanguages?.profile.languages,
    "name",
  );
  const availableLanguages = languageData?.filter(
    (lang) => !userLanguageData?.includes(lang),
  );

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

  return (
    <AddDialogTrigger
      dialogTitle="Add language"
      item="Languages"
      itemValue="Proficiency"
      selectionItems={availableLanguages as string[]}
      selectionItemsValues={ALL_PROFICIENCY_LEVELS}
      handleAdd={handleAddLanguage}
    />
  );
}

export default AddProfileLanguage;
