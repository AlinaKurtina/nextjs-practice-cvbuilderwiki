"use client";

import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { GET_USER_LANGUAGES } from "@/gql/queries/languages/queries";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { UserData } from "@/types";
import AddProfileLanguage from "./components/AddProfileLanguage";
import LanguageCategory from "./components/LanguageCategory";
import RemoveProfileLanguage from "./components/RemoveProfileLanguage";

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
