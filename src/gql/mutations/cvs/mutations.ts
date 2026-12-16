import { gql } from "@apollo/client";

const ADD_CV_PROJECT = gql`
mutation addCvProject($input: AddCvProjectInput!) {
  addCvProject(project: $input) {
    id
    projects {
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

const UPDATE_CV_PROJECT = gql`
mutation updateCvProject($input: UpdateCvProjectInput!) {
  updateCvProject(project: $input) {
    id
    projects {
      start_date
      end_date
      roles
      responsibilities
    }
  }
}
`;

const REMOVE_CV_PROJECT = gql`
mutation removeCvProject($input: RemoveCvProjectInput!) {
  removeCvProject(project: $input) {
    id
    projects {
      id
      name
    }
  }
}
`;

export { ADD_CV_PROJECT, UPDATE_CV_PROJECT, REMOVE_CV_PROJECT };
