import type {
  Dispatch,
  JSX,
  PropsWithChildren,
  SetStateAction,
  SubmitEvent,
} from "react";
import CommonButton from "@/components/common/CommonButton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import ErrorSpan from "../ErrorSpan";

export interface DialogProps extends PropsWithChildren {
  buttonTrigger?: JSX.Element;
  action: string | undefined;
  dialogTitle: string | undefined;
  handleSubmit: ((e: SubmitEvent<HTMLFormElement>) => void) | undefined;
  open?: boolean;
  setOpen?: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean | undefined;
  error: string | undefined;
}

function MyDialog({
  children,
  buttonTrigger,
  action,
  dialogTitle,
  handleSubmit,
  open,
  setOpen,
  isLoading,
  error,
}: DialogProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {buttonTrigger && <DialogTrigger render={buttonTrigger} />}
      <DialogContent className="sm:max-w-sm rounded-none border-none min-w-120">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
          </DialogHeader>
          <FieldGroup>{children}</FieldGroup>
          <DialogFooter className="gap-4 items-center mt-5">
            <DialogClose
              render={
                <Button
                  className="text-xs p-0 w-30 border-black rounded-full"
                  variant="ghost"
                >
                  CANCEL
                </Button>
              }
            />
            {error && <ErrorSpan errorMessage={error} />}
            <CommonButton className="w-30" type="submit" disabled={isLoading}>
              {isLoading ? "PROCESSING..." : action}
            </CommonButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default MyDialog;
