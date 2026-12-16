import { type SubmitEvent, useState } from "react";
import MySelection from "@/components/common/Selection";
import { Field } from "@/components/ui/field";
import AddButton from "./AddButton";
import MyDialog, { type DialogProps } from "./Dialog";

export interface AddDialogProps extends Partial<DialogProps> {
  selectionItems: string[];
  selectionItemsValues: string[];
  item: string;
  itemValue: string;
  handleAdd: (e: SubmitEvent<HTMLFormElement>) => void;
  isForUpdate?: boolean;
}

function AddDialogTrigger({
  dialogTitle,
  selectionItems,
  selectionItemsValues,
  item,
  itemValue,
  handleAdd,
  open,
  setOpen,
  action,
  isForUpdate,
  isLoading,
  error,
}: AddDialogProps) {
  const [itemState, setItemState] = useState<string | number | null>("");
  const [itemValueState, setItemValueState] = useState<string | number | null>(
    "",
  );

  return (
    <MyDialog
      buttonTrigger={isForUpdate ? undefined : <AddButton item={item} />}
      action={action}
      dialogTitle={dialogTitle}
      handleSubmit={handleAdd}
      open={open}
      setOpen={setOpen}
      isLoading={isLoading}
      error={error}
    >
      <Field>
        <MySelection
          value={itemState}
          className="h-10!"
          selectionItems={selectionItems}
          placeholder={item}
          onValueChange={(value: string | number | null) => setItemState(value)}
          name={item.toLowerCase()}
          isDisabled={isForUpdate}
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

export { AddButton };
export default AddDialogTrigger;
