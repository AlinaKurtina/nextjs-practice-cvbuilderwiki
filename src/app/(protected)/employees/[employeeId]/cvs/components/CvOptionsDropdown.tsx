import { EllipsisVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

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

const CV_ACTIONS = ["View", "Update", "Delete"];

function CvOptionsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<DropdownTrigger />}></DropdownMenuTrigger>
      <DropdownMenuContent className="rounded-none p-0">
        <DropdownMenuGroup>
          {CV_ACTIONS.map((action) => (
            <DropdownMenuItem key={action} className="rounded-none p-2 hover:bg-(--main-white)">{action}</DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default CvOptionsDropdown;
