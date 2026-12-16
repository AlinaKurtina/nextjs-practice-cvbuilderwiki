import { gql } from "@apollo/client";

const CHANGE_PASSWORD = gql`
mutation changePassword($input: ChangePasswordInput!) {
  changePassword(args: $input) {
    id
  }
}
`;

export { CHANGE_PASSWORD };
