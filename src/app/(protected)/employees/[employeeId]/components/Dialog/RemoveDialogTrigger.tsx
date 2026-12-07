import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import MyDialog from "./Dialog";

function RemoveButton(props: React.ComponentProps<"button">) {
  return (
    <Button
      type="button"
      variant="ghost"
      className="text-(--main-red) p-5 flex gap-2 items-center cursor-pointer"
      {...props}
    >
      <Trash />
      <span className="text-xs">REMOVE SKILLS</span>
    </Button>
  );
}

function RemoveDialogTrigger() {
  return (
    <MyDialog buttonTrigger={<RemoveButton />} action="CONFIRM" dialogTitle="">
      <span>Are you sure you want to remove <strong>3 skills</strong>?</span>
    </MyDialog>
  );
}

export default RemoveDialogTrigger;
