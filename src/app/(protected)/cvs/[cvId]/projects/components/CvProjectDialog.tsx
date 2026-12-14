import AddButton from "@/app/(protected)/employees/[employeeId]/components/Dialog/AddButton";
import MyDialog, {
  type DialogProps,
} from "@/app/(protected)/employees/[employeeId]/components/Dialog/Dialog";
import DatePickerField from "@/components/common/DatePickerField";
import FlexWrapper from "@/components/common/FlexWrapper";
import InputField from "@/components/common/InputField";
import MultiSelectField from "@/components/common/MultiSelectField";
import MySelection from "@/components/common/Selection";
import TextField from "@/components/common/TextField";
import { Field } from "@/components/ui/field";
import type { ProjectData } from "@/types";

interface Props extends Partial<ProjectData>, DialogProps {
  projects?: string[];
  handleProjectSelection?: (value: string) => void;
  isForUpdate: boolean;
}

function CvProjectDialog({
  name,
  projects,
  domain,
  description,
  environment,
  roles,
  action,
  isLoading,
  handleSubmit,
  buttonTrigger,
  handleProjectSelection,
  isForUpdate,
  dialogTitle,
  open,
  setOpen,
}: Props) {
  return (
    <MyDialog
      dialogTitle={dialogTitle}
      action={action}
      isLoading={isLoading}
      handleSubmit={handleSubmit}
      buttonTrigger={
        buttonTrigger ? (
          <AddButton item="PROJECT" className="text-button-primary" />
        ) : undefined
      }
      open={open}
      setOpen={setOpen}
    >
      <FlexWrapper className="flex-col">
        <FlexWrapper className="items-center gap-2">
          <Field>
            <MySelection
              selectionItems={projects ?? []}
              placeholder="Name"
              name="Name"
              onValueChange={handleProjectSelection}
              isDisabled={isForUpdate}
              value={isForUpdate ? name : undefined}
            />
          </Field>
          <Field key={domain}>
            <InputField
              isDisabled={true}
              defaultValue={domain}
              placeholder={domain ?? ""}
              type="text"
            />
          </Field>
        </FlexWrapper>
        <FlexWrapper className="items-center gap-2">
          <Field>
            <DatePickerField name="start_date" placeholder="Start Date" />
          </Field>
          <Field>
            <DatePickerField name="end_date" placeholder="End Date" />
          </Field>
        </FlexWrapper>
      </FlexWrapper>
      <FlexWrapper className="flex-col">
        <Field key={description}>
          <TextField
            name="description"
            placeholder={description ?? ""}
            defaultValue={description}
            isDisabled={true}
          />
        </Field>
        <Field key={environment}>
          <MySelection
            selectionItems={[]}
            isDisabled={true}
            name="environment"
            placeholder={environment ?? ""}
            value={environment}
          />
        </Field>
        <Field>
          <MultiSelectField
            name="roles"
            placeholder="Roles"
            items={roles ?? []}
          />
        </Field>
        <Field>
          <InputField
            name="responsibilities"
            placeholder="Responsibilities"
            type="text"
          />
        </Field>
      </FlexWrapper>
    </MyDialog>
  );
}

export default CvProjectDialog;
