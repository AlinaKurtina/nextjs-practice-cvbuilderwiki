import { Plus } from "lucide-react";
import { type SubmitEvent, useState } from "react";
import MySelection from "@/components/common/Selection";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import MyDialog, { type DialogProps } from "./Dialog";

interface ButtonProps extends React.ComponentProps<"button"> {
  item: string;
}

export interface AddDialogProps extends Partial<DialogProps> {
  selectionItems: string[];
  selectionItemsValues: string[];
  item: string;
  itemValue: string;
  handleAdd: (e: SubmitEvent<HTMLFormElement>) => void;
  isDisabled?: boolean;
  isForUpdate?: boolean;
}

function AddButton({ item, ...props }: ButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className="text-(--main-gray-dark) p-5 flex gap-2 cursor-pointer"
      {...props}
    >
      <Plus />
      <span className="text-xs">ADD {item.toUpperCase()}</span>
    </Button>
  );
}

function AddDialogTrigger({
  dialogTitle,
  selectionItems,
  selectionItemsValues,
  item,
  itemValue,
  handleAdd,
  isDisabled,
  open,
  setOpen,
  action,
  isForUpdate,
}: AddDialogProps) {
  const [itemState, setItemState] = useState<string | number | null>("");
  const [itemValueState, setItemValueState] = useState<string | number | null>(
    "",
  );

  return (
    <MyDialog
      buttonTrigger={isForUpdate ? undefined : <AddButton item={item} />}
      action={action!}
      dialogTitle={dialogTitle!}
      handleSubmit={handleAdd}
      open={open}
      setOpen={setOpen}
    >
      <Field>
        <MySelection
          value={itemState}
          className="h-10!"
          selectionItems={selectionItems}
          placeholder={item}
          onValueChange={(value: string | number | null) => setItemState(value)}
          name={item.toLowerCase()}
          isDisabled={isDisabled}
        />
      </Field>
      <Field>
        <MySelection
          value={itemValueState}
          className="h-10!"
          selectionItems={selectionItemsValues}
          placeholder={itemValue}
          onValueChange={(value: string | number | null) =>
            setItemValueState(value)
          }
          name={itemValue.toLowerCase()}
        />
      </Field>
    </MyDialog>
  );
}

export default AddDialogTrigger;
