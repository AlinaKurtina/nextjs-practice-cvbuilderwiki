import { gql, type TypedDocumentNode } from "@apollo/client";

const POSITIONS: TypedDocumentNode = gql`
query positions($input: SearchPaginationInput) {
  positions(params: $input) {
    items {
      id
      name
    }
  }
}
`;

export { POSITIONS };
