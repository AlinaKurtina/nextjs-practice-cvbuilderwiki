import type { Key } from "react";
import DatePickerField from "@/components/common/DatePickerField";
import AddButton from "@/components/common/Dialog/AddButton";
import MyDialog, { type DialogProps } from "@/components/common/Dialog/Dialog";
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
  error,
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
      error={error}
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
              error={error}
            />
          </Field>
          <Field key={domain}>
            <InputField
              isDisabled={true}
              defaultValue={domain}
              placeholder="Domain"
              type="text"
              error={error}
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
            placeholder="Description"
            defaultValue={description}
            isDisabled={true}
            error={error}
          />
        </Field>
        <Field key={environment as Key}>
          <MultiSelectField
            isDisabled={true}
            name="environment"
            placeholder="Environment"
            defaultValue={
              environment === "Environment"
                ? undefined
                : (environment as string[])
            }
            items={[]}
            error={error}
          />
        </Field>
        <Field>
          <MultiSelectField
            name="roles"
            placeholder="Roles"
            items={roles ?? []}
            error={error}
          />
        </Field>
        <Field>
          <InputField
            name="responsibilities"
            placeholder="Responsibilities"
            type="text"
            error={error}
          />
        </Field>
      </FlexWrapper>
    </MyDialog>
  );
}

export default CvProjectDialog;
