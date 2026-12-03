import { cn } from "cn";
import type { PropsWithChildren } from "react";
import { Button } from "../ui/button";

interface Props extends PropsWithChildren {
  handleClick?: () => void;
  disabled?: boolean;
  className?: string;
  props?: React.ComponentProps<"button">;
}

function CommonButton({
  children,
  handleClick,
  disabled,
  className,
  props,
}: Props) {
  return (
    <Button
      className={cn(
        "rounded-full p-5 w-40 text-xs bg-button-primary",
        className,
      )}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </Button>
  );
}

export default CommonButton;
