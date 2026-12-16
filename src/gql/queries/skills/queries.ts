import { gql, type TypedDocumentNode } from "@apollo/client";

const GET_USER_SKILLS: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    skills {
      name
      categoryId
      mastery 
    }
  }
}
`;

const GET_ALL_SKILLS: TypedDocumentNode = gql`
query skills {
  skills {
    items {
      id
      name
      category_name
      category {
        id
      }
    }
  }
}
`;

export { GET_USER_SKILLS, GET_ALL_SKILLS };
