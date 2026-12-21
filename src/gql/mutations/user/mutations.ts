import { gql } from "@apollo/client";

const CHANGE_PASSWORD = gql`
mutation changePassword($input: ChangePasswordInput!) {
  changePassword(args: $input) {
    id
  }
}
`;

const SEND_VERIFICATION = gql`
mutation sendVerification($input: String!) {
  sendVerification(email: $input)
}
`;

export { CHANGE_PASSWORD, SEND_VERIFICATION };
