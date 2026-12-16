import { gql, type TypedDocumentNode } from "@apollo/client";

const GET_ALL_LANGUAGES: TypedDocumentNode = gql`
query languages($input: SearchPaginationInput) {
  languages(params: $input) {
    items {
      name
    }
  }
}
`;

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

export { GET_ALL_LANGUAGES, GET_USER_LANGUAGES };
