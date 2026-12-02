import FlexWrapper from "@/components/common/FlexWrapper";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

// import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";

function UserInfo() {
  return (
    <FlexWrapper className="text-sm gap-3 font-secondary pl-5">
      <Avatar size="lg">
        <AvatarImage src="" />
      </Avatar>
      <FlexWrapper className="flex items-center">
        <span className="">Name Surname</span>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default UserInfo;
