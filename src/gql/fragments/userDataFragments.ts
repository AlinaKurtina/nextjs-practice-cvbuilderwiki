import { gql, type TypedDocumentNode } from "@apollo/client";

const USER_EMAIL: TypedDocumentNode = gql`
query user($input: ID!) {
  user(userId: $input) {
  id
  email
}
}
`;

export { USER_EMAIL };