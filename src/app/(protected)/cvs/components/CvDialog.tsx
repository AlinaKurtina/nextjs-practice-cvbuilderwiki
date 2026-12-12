import InputField from "@/components/common/InputField";
import TextField from "@/components/common/TextField";
import AddButton from "../../employees/[employeeId]/components/Dialog/AddButton";
import type { AddDialogProps } from "../../employees/[employeeId]/components/Dialog/AddDialogTrigger";
import MyDialog, {
  type DialogProps,
} from "../../employees/[employeeId]/components/Dialog/Dialog";

interface Props extends Partial<DialogProps>, Partial<AddDialogProps> {
  defaultNameValue?: string;
  defaultEducationValue?: string;
  defaultDescriptionValue?: string;
}

function CvDialog({
  handleSubmit,
  dialogTitle,
  action,
  defaultNameValue,
  defaultEducationValue,
  defaultDescriptionValue,
  isForUpdate,
  open,
  setOpen,
}: Props) {
  return (
    <MyDialog
      buttonTrigger={
        isForUpdate ? undefined : (
          <AddButton item="CV" className="text-(--main-red)" />
        )
      }
      action={action!}
      dialogTitle={dialogTitle!}
      handleSubmit={handleSubmit!}
      open={open}
      setOpen={setOpen}
    >
      <InputField
        name="Name"
        type="text"
        placeholder="Name"
        defaultValue={defaultNameValue ?? ""}
      />
      <InputField
        name="Education"
        type="text"
        placeholder="Education"
        defaultValue={defaultEducationValue ?? ""}
      />
      <TextField
        name="Description"
        placeholder="Description"
        defaultValue={defaultDescriptionValue ?? ""}
      />
    </MyDialog>
  );
}

export default CvDialog;
