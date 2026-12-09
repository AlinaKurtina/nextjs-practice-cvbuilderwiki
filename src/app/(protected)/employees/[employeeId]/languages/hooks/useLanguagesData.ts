import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { extractByKey, getCurrentUserId } from "@/lib/utils";
import { GET_USER_LANGUAGES } from "../page";

const GET_ALL_LANGUAGES: TypedDocumentNode = gql`
query languages($input: SearchPaginationInput) {
  languages(params: $input) {
    items {
      name
    }
  }
}
`;

export const ALL_PROFICIENCY_LEVELS = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
  "Native",
];

function useLanguagesData() {
  const {
    data: langData,
    loading: langDataLoading,
    error: langError,
  } = useQuery(GET_ALL_LANGUAGES);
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

  return { langDataLoading, langError, availableLanguages, currentUserId };
}

export default useLanguagesData;
