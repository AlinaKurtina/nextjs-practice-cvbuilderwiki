import { gql, type TypedDocumentNode } from "@apollo/client";
import {
  CV_PERSONAL_FIELDS,
  CV_PROJECTS_FIELDS,
  CV_SKILLS_FIELDS,
} from "@/gql/fragments/cvFragments";

const GET_USER_CVS: TypedDocumentNode = gql`
query cvsByUserId($id: ID!, $input: SearchPaginationInput!) {
  cvsByUserId(userId: $id, params: $input) {
    items {
      id
      name
      education
      description
    }
    total_pages
  }
}
`;

const GET_CV_NAME_BY_ID: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    name
  }
}
`;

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
    total_pages
  }
}
`;

const GET_USER_CV_PROJECTS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
  id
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

const GET_FULL_CV_DATA: TypedDocumentNode = gql`
  query GetFullCvData($input: ID!) {
    cv(cvId: $input) {
      id
      ...CvPersonalFields
      ...CvProjectsFields
      ...CvSkillsFields
    }
  }
  ${CV_PERSONAL_FIELDS}
  ${CV_PROJECTS_FIELDS}
  ${CV_SKILLS_FIELDS}
`;

export {
  GET_USER_CVS,
  GET_CV_NAME_BY_ID,
  GET_CV_DETAILS,
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
  GET_FULL_CV_DATA,
};
