import { gql, type TypedDocumentNode } from "@apollo/client";

const UPDATE_PROFILE_QUERY: TypedDocumentNode = gql`
mutation updateProfile($input: UpdateProfileInput!) {
  updateProfile(profile: $input) {
    id
    full_name
    first_name
    last_name
  }
}
`;

const UPLOAD_AVATAR = gql`
mutation uploadAvatar($input: UploadAvatarInput!) {
  uploadAvatar(avatar: $input) 
}
`;

export { UPLOAD_AVATAR, UPDATE_PROFILE_QUERY };
