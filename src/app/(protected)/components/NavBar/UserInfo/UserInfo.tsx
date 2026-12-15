import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import FlexWrapper from "@/components/common/FlexWrapper";

const ME_QUERY: TypedDocumentNode = gql`
query me {
  me {
  id
  first_name
  last_name
  avatar
  }
}
`;

function UserInfo() {
  const { data } = useQuery(ME_QUERY);
  const fullName = `${data?.me.first_name} ${data?.me.last_name}`;

  return (
    <FlexWrapper className="text-sm gap-3 font-secondary pl-5">
      <AvatarWithFallback
        avatar={data?.me.avatar}
        firstName={data?.me.first_name ?? data?.me.email}
      />
      <FlexWrapper className="flex items-center">
        <span className="">{fullName ?? "Name is not set"}</span>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default UserInfo;
