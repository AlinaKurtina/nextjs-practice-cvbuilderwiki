import type { PropsWithChildren } from "react";
import { Button } from "../ui/button";

interface Props extends PropsWithChildren {
  handleClick?: () => void;
}

function CommonButton({ children, handleClick }: Props) {
  return (
    <Button className="rounded-full p-5 w-40 text-xs bg-button-primary" onClick={handleClick}>
      {children}
    </Button>
  );
}

export default CommonButton;
