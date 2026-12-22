import { gql, type TypedDocumentNode } from "@apollo/client";

const CREATE_CV = gql`
mutation createCv($input: CreateCvInput!) {
  createCv(cv: $input) {
    id
    name
  }
}
`;

const DELETE_CV = gql`
mutation deleteCv($input: DeleteCvInput!) {
  deleteCv(cv: $input) {
    affected
  }
}
`;

const UPDATE_CV = gql`
mutation updateCv($input: UpdateCvInput!) {
  updateCv(cv: $input) {
    id
    name
    education
    description
  }
}
`;

const ADD_CV_SKILL = gql`
mutation addCvSkill($input: AddCvSkillInput!) {
  addCvSkill(skill: $input) {
    id
  }
}
`;

const DELETE_CV_SKILL = gql`
mutation deleteCvSkill($input: DeleteCvSkillInput!) {
  deleteCvSkill(skill: $input) {
    skills {
      name
      categoryId
    }
  }
}
`;

const UPDATE_CV_SKILL = gql`
mutation updateCvSkill($input: UpdateCvSkillInput!) {
  updateCvSkill(skill: $input) {
    id
    skills {
      name
      categoryId
    }
  }
}
`;

const ADD_CV_PROJECT = gql`
mutation addCvProject($input: AddCvProjectInput!) {
  addCvProject(project: $input) {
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

const UPDATE_CV_PROJECT = gql`
mutation updateCvProject($input: UpdateCvProjectInput!) {
  updateCvProject(project: $input) {
    id
    projects {
      id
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

const EXPORT_PDF_MUTATION: TypedDocumentNode = gql`
  mutation ExportPdf($input: ExportPdfInput!) {
    exportPdf(pdf: $input)
  }
`;

export {
  CREATE_CV,
  DELETE_CV,
  UPDATE_CV,
  ADD_CV_SKILL,
  DELETE_CV_SKILL,
  UPDATE_CV_SKILL,
  ADD_CV_PROJECT,
  UPDATE_CV_PROJECT,
  REMOVE_CV_PROJECT,
  EXPORT_PDF_MUTATION,
};
