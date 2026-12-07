import FlexWrapper from "@/components/common/FlexWrapper";
import AddDialogTrigger from "./Dialog/AddDialogTrigger";
import RemoveDialogTrigger from "./Dialog/RemoveDialogTrigger";

type ItemCategory = "SKILL" | "LANGUAGE";

interface Props {
  itemCategory: ItemCategory;
}

function AddRemoveButtons({ itemCategory = 'SKILL' }: Props) {

  return (
    <FlexWrapper className="justify-end mr-50">
      <AddDialogTrigger />
      <RemoveDialogTrigger />
    </FlexWrapper>
  );
}

export default AddRemoveButtons;
