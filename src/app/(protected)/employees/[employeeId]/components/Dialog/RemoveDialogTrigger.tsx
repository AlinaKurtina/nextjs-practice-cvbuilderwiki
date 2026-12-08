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
}: Props) {
  return (
    <MyDialog
      buttonTrigger={buttonTrigger}
      action={action}
      dialogTitle={dialogTitle}
      handleSubmit={handleSubmit}
    >
      <span>
        Are you sure you want to remove {itemsCount} {item}?
      </span>
    </MyDialog>
  );
}

export default RemoveDialogTrigger;