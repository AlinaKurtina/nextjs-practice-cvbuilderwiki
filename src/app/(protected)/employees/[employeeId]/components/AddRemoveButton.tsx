import FlexWrapper from "@/components/common/FlexWrapper";
import AddDialogTrigger, {
  type AddDialogProps,
} from "./Dialog/AddDialogTrigger";
import RemoveDialogTrigger from "./Dialog/RemoveDialogTrigger";

// type ItemCategory = "skill" | "language";

interface Props extends AddDialogProps {}

function AddRemoveButtons({
  item,
  dialogTitle,
  itemValue,
  selectionItems,
  selectionItemsValues,
  handleAdd,
}: Props) {
  return (
    <FlexWrapper className="justify-end mr-50">
      <AddDialogTrigger
        item={item ?? ""}
        itemValue={itemValue ?? ""}
        dialogTitle={dialogTitle ?? ""}
        selectionItems={selectionItems ?? []}
        selectionItemsValues={selectionItemsValues ?? []}
        handleAdd={handleAdd}
      />
      <RemoveDialogTrigger />
    </FlexWrapper>
  );
}

export default AddRemoveButtons;
