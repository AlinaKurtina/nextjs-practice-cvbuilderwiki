import { gql, type TypedDocumentNode } from "@apollo/client";

const CV_PERSONAL_FIELDS: TypedDocumentNode = gql`
  fragment CvPersonalFields on Cv {
    id
    name
    education
    description
    user {
      id
      profile {
        full_name
        skills {
        categoryId
        name
        mastery
      }
      }
      position {
        name
      }
    }
    languages {
      name
      proficiency
    }
    projects {
      id
      domain
    }
    skills {
      categoryId
      name
      mastery
    }
  }
`;

const CV_PROJECTS_FIELDS: TypedDocumentNode = gql`
  fragment CvProjectsFields on Cv {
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
`;

const CV_SKILLS_FIELDS: TypedDocumentNode = gql`
  fragment CvSkillsFields on Cv {
    id
    skills {
      categoryId
      name
      mastery
    }
  }
`;

export { CV_PERSONAL_FIELDS, CV_PROJECTS_FIELDS, CV_SKILLS_FIELDS };
