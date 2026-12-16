import { gql, type TypedDocumentNode } from "@apollo/client";

const GET_CV_DETAILS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    id
    name
    education
    description
  }
}
`;

const GET_ALL_CV_PROJECTS: TypedDocumentNode = gql`
query projects($input: SearchPaginationInput) {
  projects(params: $input) {
    items {
      id
      name
      internal_name
      domain
      start_date
      end_date
      description
      environment
    }
  }
}
`;

const GET_USER_CV_PROJECTS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    projects {
      id
      name
      description
      domain
      start_date
      end_date
      environment
      roles
      responsibilities
    }
  }
}
`;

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


export { GET_CV_DETAILS, GET_ALL_CV_PROJECTS, GET_USER_CV_PROJECTS, POSITIONS };
