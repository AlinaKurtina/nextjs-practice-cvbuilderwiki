import { gql, type TypedDocumentNode } from "@apollo/client";

const ADD_PROFILE_SKILL: TypedDocumentNode = gql`
mutation addProfileSkill($input: AddProfileSkillInput!) {
  addProfileSkill(skill: $input) {
    skills {
      name
      mastery
    }
  }
}
`;

const DELETE_PROFILE_SKILL = gql`
mutation deleteProfileSkill($input: DeleteProfileSkillInput!) {
  deleteProfileSkill(skill: $input) {
    id
    full_name
    skills {
      name
    }
  }
}
`;

const UPDATE_PROFILE_SKILL: TypedDocumentNode = gql`
mutation updateProfileSkill($input: UpdateProfileSkillInput!) {
  updateProfileSkill(skill: $input) {
    id
  }
}
`;

export { ADD_PROFILE_SKILL, DELETE_PROFILE_SKILL, UPDATE_PROFILE_SKILL };
