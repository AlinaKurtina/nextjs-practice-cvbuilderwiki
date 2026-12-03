import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";

const ME_QUERY: TypedDocumentNode = gql`
query me {
  me {
  id
  created_at
  first_name
  last_name
  full_name
  avatar
  email
  is_verified
  }
}
`;

function UserInfo() {
  const { data } = useQuery(ME_QUERY);

  return (
    <FlexWrapper className="text-sm gap-3 font-secondary pl-5">
      <AvatarWithFallback
        avatar={data?.me.avatar}
        firstName={data?.me.first_name ?? data?.me.email}
      />
      <FlexWrapper className="flex items-center">
        <span className="">{data?.me.full_name ?? "Name is not set"}</span>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default UserInfo;
