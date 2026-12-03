import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface Props {
  avatar: string;
  firstName: string;
  className?: string;
  props?: React.ComponentProps<"div">;
}

function AvatarWithFallback({ avatar, firstName, className, ...props }: Props) {
  return (
    <Avatar className={cn("", className)} {...props}>
      {avatar ? (
        <AvatarImage src={avatar} />
      ) : (
        <AvatarFallback>{firstName?.split("")[0]}</AvatarFallback>
      )}
    </Avatar>
  );
}

export default AvatarWithFallback;
