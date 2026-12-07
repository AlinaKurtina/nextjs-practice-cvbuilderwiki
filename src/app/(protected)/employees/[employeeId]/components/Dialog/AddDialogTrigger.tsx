import { Plus } from "lucide-react";
import MySelection from "@/components/common/Selection";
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
import { Field, FieldGroup } from "@/components/ui/field";
import CommonButton from "@/components/common/CommonButton";

function AddButton(props: React.ComponentProps<"button">) {
  return (
    <Button
      type="button"
      variant="ghost"
      className="text-(--main-gray-dark) p-5 flex gap-2 cursor-pointer"
      {...props}
    >
      <Plus />
      <span className="text-xs">ADD SKILL</span>
    </Button>
  );
}

function AddDialogTrigger() {
  return (
    <Dialog>
      <form>
        <DialogTrigger render={<AddButton />} />
        <DialogContent className="sm:max-w-sm rounded-none border-none min-w-120">
          <DialogHeader>
            <DialogTitle>Add skill</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <MySelection className="h-10!" />
            </Field>
            <Field>
              <MySelection className="h-10!" />
            </Field>
          </FieldGroup>
          <DialogFooter className="gap-4 items-center">
            <DialogClose
              render={
                <Button className="text-xs p-0 w-30 border-black rounded-full" variant="ghost">
                  CANCEL
                </Button>
              }
            />
            <CommonButton className="w-30" type="submit">ADD</CommonButton>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}

export default AddDialogTrigger;
