import { gql, type TypedDocumentNode } from "@apollo/client";

const LOGIN: TypedDocumentNode = gql`
mutation login($input: AuthInput!) {
  login(auth: $input) {
    user {
      id
    }
    access_token
    refresh_token
  }
}
`;

const SIGNUP: TypedDocumentNode = gql`
  mutation signup($input: SignupInput!) {
  signup(auth: $input) {
    user {
      id
    }
    access_token
    refresh_token
  }
} 
`;

const FORGOT_PASSWORD = gql`
mutation forgotPassword($input: ForgotPasswordInput!) {
  forgotPassword(auth: $input)
}
`;

const RESET_PASSWORD = gql`
  mutation resetPassword($input: ResetPasswordInput!) {
    resetPassword(auth: $input)
  }
`;

const VERIFY_EMAIL = gql`
  mutation verifyEmail($input: VerifyMailInput!) {
    verifyMail(mail: $input) 
}
`;

export { LOGIN, SIGNUP, FORGOT_PASSWORD, RESET_PASSWORD, VERIFY_EMAIL };
