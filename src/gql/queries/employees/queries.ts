import { gql, type TypedDocumentNode } from "@apollo/client";

const GET_USER_NAME_BY_ID: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    full_name
  }
}
`;

const PROFILE_QUERY: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    id
    avatar
    first_name
    last_name
    full_name
    created_at
  }
}
`;

const USER_DETAILS_QUERY: TypedDocumentNode = gql`
query user($input: ID!) {
  user(userId: $input) {
  id
  email
  is_verified
  department {
  name
  }
  position {
  name
  }
  }
}
`;

export { GET_USER_NAME_BY_ID, PROFILE_QUERY, USER_DETAILS_QUERY };
