import { EllipsisVertical } from "lucide-react";
import type { ComponentProps, JSX } from "react";
import type { Action } from "@/types";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

function DropdownTrigger({ ...props }: ComponentProps<"button">) {
  return (
    <Button {...props} variant="ghost">
      <EllipsisVertical
        color="#626262"
        size={17}
        className="hover:border-(--main-gray) hover:border rounded-full"
      />
    </Button>
  );
}

interface Props {
  actions: Action[];
  buttonTrigger?: JSX.Element;
}

function OptionsDropdown({ actions, buttonTrigger }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={buttonTrigger ? buttonTrigger : <DropdownTrigger />}
      ></DropdownMenuTrigger>
      <DropdownMenuContent className="rounded-none p-0 border-(--main-gray-dark)/50 border">
        <DropdownMenuGroup>
          {actions.map((action) => (
            <DropdownMenuItem
              key={action.title}
              className="rounded-none p-2 text-(--main-gray-dark) hover:bg-(--main-white)"
              onClick={action.callback}
            >
              {action.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default OptionsDropdown;
