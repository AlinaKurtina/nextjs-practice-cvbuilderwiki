import type { PropsWithChildren } from "react";
import { Button } from "../ui/button";

interface Props extends PropsWithChildren {
  handleClick?: () => void;
  disabled?: boolean
}

function CommonButton({ children, handleClick, disabled }: Props) {
  return (
    <Button className="rounded-full p-5 w-40 text-xs bg-button-primary" onClick={handleClick} disabled={disabled}>
      {children}
    </Button>
  );
}

export default CommonButton;
