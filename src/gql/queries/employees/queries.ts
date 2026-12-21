import { gql, type TypedDocumentNode } from "@apollo/client";
import type {
  UsersQueryData,
  UsersQueryVariables,
} from "@/app/(protected)/employees/page";

const ME_QUERY: TypedDocumentNode = gql`
query me {
  me {
  id
  first_name
  last_name
  avatar
  }
}
`;

const USERS: TypedDocumentNode<UsersQueryData, UsersQueryVariables> = gql`
query users($input: SearchPaginationInput) {
  users(params: $input) {
    items {
      profile {
        id
        first_name
        last_name
        avatar
      }
      email
      department {
        name
      }
      position {
        name
      }
    }
    total
    page
    total_pages
  }
}
`;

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

export {
  ME_QUERY,
  USERS,
  GET_USER_NAME_BY_ID,
  PROFILE_QUERY,
  USER_DETAILS_QUERY,
};
