/** biome-ignore-all lint/style/noNonNullAssertion: these cannot be empty */
import InputField from "@/components/common/InputField";
import TextField from "@/components/common/TextField";
import AddButton from "../../../../components/common/Dialog/AddButton";
import type { AddDialogProps } from "../../../../components/common/Dialog/AddDialogTrigger";
import MyDialog, {
  type DialogProps,
} from "../../../../components/common/Dialog/Dialog";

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
  error,
  isLoading,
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
      error={error}
      isLoading={isLoading}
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
