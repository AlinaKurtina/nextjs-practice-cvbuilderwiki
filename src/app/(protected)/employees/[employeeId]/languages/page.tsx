"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import LanguageCategory from "./components/LanguageCategory";
import { useParams } from "next/navigation";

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
  const { data, loading, error } = useQuery(GET_USER_LANGUAGES, 
    {
      variables: {
        input: params.employeeId
      }
    }
  );
  return (
    <LanguageCategory
      langArr={data?.profile.languages}
      langCategory="Current Category"
    />
  );
}

export default LanguagesPage;
