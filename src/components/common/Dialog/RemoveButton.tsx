import { Trash } from "lucide-react";
import CommonButton from "@/components/common/CommonButton";
import { Button } from "@/components/ui/button";
import type { DialogProps } from "./Dialog";
import RemoveDialogTrigger from "./RemoveDialogTrigger";

export interface RemoveButtonProps extends Partial<DialogProps>, Props {
  props?: React.ComponentProps<"button">;
  item: string;
  areSelectable: boolean;
  count: number;
}

interface Props extends React.ComponentProps<"button"> {
  setSelectable: (value: boolean) => void;
  count: number;
  isDisabled?: boolean;
}

function RemoveTrigger({ count, setSelectable, isDisabled, ...props }: Props) {
  return (
    <CommonButton
      className="flex"
      handleClick={() => {
        setSelectable(false);
      }}
      {...props}
      disabled={isDisabled}
    >
      <span>REMOVE</span>
      {count !== 0 && (
        <span className="bg-white rounded-full px-1 text-button-primary">
          {count}
        </span>
      )}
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
  isDisabled,
  isLoading,
  error,
}: RemoveButtonProps) {
  if (areSelectable) {
    return (
      <RemoveDialogTrigger
        itemsCount={count}
        buttonTrigger={
          <RemoveTrigger
            setSelectable={setSelectable}
            count={count}
            isDisabled={isDisabled}
          />
        }
        item={item.toLowerCase()}
        dialogTitle={dialogTitle}
        handleSubmit={handleSubmit}
        action="CONFIRM"
        isLoading={isLoading}
        error={error}
      />
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className="text-button-primary p-5 flex gap-2 items-center cursor-pointer"
      {...props}
      onClick={() => setSelectable(true)}
    >
      <Trash />
      <span className="text-xs">REMOVE {item.toUpperCase()}</span>
    </Button>
  );
}

export default RemoveButton;
