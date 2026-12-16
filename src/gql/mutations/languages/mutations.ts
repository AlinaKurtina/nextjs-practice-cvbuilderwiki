import { gql, type TypedDocumentNode } from "@apollo/client";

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

const DELETE_PROFILE_LANGUAGE = gql`
mutation deleteProfileLanguage($input: DeleteProfileLanguageInput!) {
  deleteProfileLanguage(language: $input) {
    id
  }
}
`;

const UPDATE_PROFILE_LANGUAGE: TypedDocumentNode = gql`
mutation updateProfileLanguage($input: UpdateProfileLanguageInput!) {
  updateProfileLanguage(language: $input) {
    id
  }
}
`;

export { ADD_PROFILE_LANGUAGE, DELETE_PROFILE_LANGUAGE, UPDATE_PROFILE_LANGUAGE };
