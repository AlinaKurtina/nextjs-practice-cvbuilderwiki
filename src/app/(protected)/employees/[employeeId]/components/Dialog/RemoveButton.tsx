import { Trash } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import CommonButton from "@/components/common/CommonButton";
import { Button } from "@/components/ui/button";
import type { DialogProps } from "./Dialog";
import RemoveDialogTrigger from "./RemoveDialogTrigger";

export interface RemoveButtonProps extends DialogProps, Props {
  props?: React.ComponentProps<"button">;
  item: string;
  areSelectable: boolean;
  count: number;
}

interface Props extends React.ComponentProps<"button"> {
  setSelectable: Dispatch<SetStateAction<boolean>>;
  count: number;
}

function RemoveTrigger({ count, setSelectable, ...props }: Props) {
  return (
    <CommonButton {...props}>
      REMOVE <span>{count === 0 ? "" : count}</span>
    </CommonButton>
  );
}

function RemoveButton({
  props,
  item,
  dialogTitle,
  handleSubmit,
  areSelectable,
  count,
  setSelectable,
}: RemoveButtonProps) {
  if (areSelectable) {
    return (
      <RemoveDialogTrigger
        itemsCount={count}
        buttonTrigger={
          <RemoveTrigger setSelectable={setSelectable} count={count} />
        }
        item={item.toLowerCase()}
        dialogTitle={dialogTitle}
        handleSubmit={handleSubmit}
        action="CONFIRM"
      />
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className="text-(--main-red) p-5 flex gap-2 items-center cursor-pointer"
      {...props}
      onClick={() => setSelectable(true)}
    >
      <Trash />
      <span className="text-xs">REMOVE {item.toUpperCase()}</span>
    </Button>
  );
}

export default RemoveButton;
