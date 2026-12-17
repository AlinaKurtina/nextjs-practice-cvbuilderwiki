import { gql, type TypedDocumentNode } from "@apollo/client";

const GET_CATEGORIES: TypedDocumentNode = gql`
query skillCategories {
  skillCategories {
    id
    name
    order
  }
}
`;

export { GET_CATEGORIES };
