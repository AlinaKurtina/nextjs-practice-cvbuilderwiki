import { useQuery } from "@apollo/client/react";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import FlexWrapper from "@/components/common/FlexWrapper";
import { ME_QUERY } from "@/gql/queries/employees/queries";

function UserInfo() {
  const { data } = useQuery(ME_QUERY);
  const fullName = `${data?.me.first_name ?? "Name"} ${data?.me.last_name ?? "is not set"}`;

  return (
    <FlexWrapper className="text-sm gap-3 font-secondary pl-5">
      <AvatarWithFallback
        avatar={data?.me.avatar}
        firstName={data?.me.first_name ?? data?.me.email}
      />
      <FlexWrapper className="flex items-center">
        <span className="">{fullName}</span>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default UserInfo;
