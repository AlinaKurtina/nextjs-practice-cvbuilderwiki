import { gql, type TypedDocumentNode } from "@apollo/client";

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

export { PROFILE_QUERY, USER_DETAILS_QUERY };
