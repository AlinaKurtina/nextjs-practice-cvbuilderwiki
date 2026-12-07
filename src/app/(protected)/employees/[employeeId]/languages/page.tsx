"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { Loader } from "lucide-react";
import { useParams } from "next/navigation";
import ErrorSpan from "@/components/common/ErrorSpan";
import LanguageCategory from "./components/LanguageCategory";

const GET_USER_LANGUAGES: TypedDocumentNode = gql`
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
  const params = useParams();
  const { data, loading, error } = useQuery(GET_USER_LANGUAGES, {
    variables: {
      input: params.employeeId,
    },
  });
  if (loading) return <Loader />;
  return (
    <>
      {error && <ErrorSpan errorMessage="Failed to fetch languages." />}
      <LanguageCategory
        langArr={data?.profile.languages}
        langCategory="Current Category"
      />
    </>
  );
}

export default LanguagesPage;
