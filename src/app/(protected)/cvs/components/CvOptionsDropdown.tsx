import { EllipsisVertical } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { CvData } from "@/types";
import DeleteCvTrigger from "./DeleteCvTrigger";
import UpdateCvTrigger from "./UpdateCvTrigger";
import { useRouter } from "next/navigation";

function DropdownTrigger({ ...props }: ComponentProps<"button">) {
  return (
    <Button {...props} variant="ghost">
      <EllipsisVertical
        color="#626262"
        size={17}
        className="hover:border-(--main-gray) hover:border rounded-full"
      />
    </Button>
  );
}

function CvOptionsDropdown({
  name,
  education,
  description,
  id,
}: Partial<CvData>) {
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const router = useRouter();

  const CV_ACTIONS = [
    {
      title: "View",
      callback: () => {
        router.push(`cvs/${String(id)}`);
      },
    },
    { title: "Update", callback: () => setOpenUpdateDialog(true) },
    { title: "Delete", callback: () => setOpenDeleteDialog(true) },
  ];

  return (
    <>
      {openUpdateDialog && (
        <UpdateCvTrigger
          id={id}
          open={openUpdateDialog}
          setOpen={setOpenUpdateDialog}
          name={name}
          education={education}
          description={description}
        />
      )}
      {openDeleteDialog && (
        <DeleteCvTrigger
          name={name}
          id={id}
          open={openDeleteDialog}
          setOpen={setOpenDeleteDialog}
        />
      )}
      <DropdownMenu>
        <DropdownMenuTrigger render={<DropdownTrigger />}></DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-none p-0 border-(--main-gray-dark)/50 border-1">
          <DropdownMenuGroup>
            {CV_ACTIONS.map((action) => (
              <DropdownMenuItem
                key={action.title}
                className="rounded-none p-2 text-(--main-gray-dark) hover:bg-(--main-white)"
                onClick={action.callback}
              >
                {action.title}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

export default CvOptionsDropdown;
