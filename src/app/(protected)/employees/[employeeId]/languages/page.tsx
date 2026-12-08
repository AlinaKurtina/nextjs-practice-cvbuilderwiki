"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { UserData } from "@/types";
import AddProfileLanguage from "./components/AddProfileLanguage";
import LanguageCategory from "./components/LanguageCategory";
import FlexWrapper from "@/components/common/FlexWrapper";
import RemoveProfileLanguage from "./components/RemoveProfileLanguage";

export const GET_USER_LANGUAGES: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    languages {
      name 
      proficiency
    }
  }
}
`;

function LanguagesPage() {
  const { getNewItem } = useLocalStorage();
  const currentId = getNewItem<UserData>("userData")?.id;
  const params = useParams();
  const { data, loading, error } = useQuery(GET_USER_LANGUAGES, {
    variables: {
      input: params.employeeId,
    },
  });
  const isCurrentUser = currentId === params.employeeId;
  if (loading) return <Loader />;
  return (
    <>
      {error && <ErrorSpan errorMessage="Failed to fetch languages." />}
      <LanguageCategory
        langArr={data?.profile.languages}
        langCategory="Current Category"
      />
      {isCurrentUser && (
        <FlexWrapper className="justify-end mr-70">
          <AddProfileLanguage />
          <RemoveProfileLanguage />
        </FlexWrapper>
      )}
    </>
  );
}

export default LanguagesPage;
