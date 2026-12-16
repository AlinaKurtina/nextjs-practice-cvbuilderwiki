import { gql, type TypedDocumentNode } from "@apollo/client";

const DEPARTMENTS: TypedDocumentNode = gql`
query departments {
  departments {
    items {
      name
    }
  }
}`;

export { DEPARTMENTS };
