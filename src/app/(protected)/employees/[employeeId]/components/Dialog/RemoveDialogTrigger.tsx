import MyDialog, { type DialogProps } from "./Dialog";

interface Props extends DialogProps {
  itemsCount: number;
  item: string;
}

function RemoveDialogTrigger({
  buttonTrigger,
  dialogTitle,
  handleSubmit,
  itemsCount,
  item,
  action,
  isLoading
}: Props) {
  return (
    <MyDialog
      buttonTrigger={buttonTrigger}
      action={action}
      dialogTitle={dialogTitle}
      handleSubmit={handleSubmit}
      isLoading={isLoading}
    >
      <span>
        Are you sure you want to remove {itemsCount} {item}?
      </span>
    </MyDialog>
  );
}

export default RemoveDialogTrigger;