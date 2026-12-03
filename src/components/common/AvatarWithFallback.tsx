import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface Props {
  avatar: string;
  firstName: string;
  className?: string;
  size?: "default" | "sm" | "lg" | undefined;
  props?: React.ComponentProps<"div">;
}

function AvatarWithFallback({ avatar, firstName, className, size, ...props }: Props) {
  return (
    <Avatar className={cn("", className)} {...props} size={size}>
      {avatar ? (
        <AvatarImage src={avatar} />
      ) : (
        <AvatarFallback>{firstName?.split("")[0]}</AvatarFallback>
      )}
    </Avatar>
  );
}

export default AvatarWithFallback;
