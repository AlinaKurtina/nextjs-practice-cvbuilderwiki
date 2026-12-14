import { useState } from "react";
import OptionsDropdown from "@/components/common/OptionsDropdown";
import type { Action } from "@/types";
import UpdateCvProjectTrigger from "./UpdateCvProjectTrigger";

interface Props {
  name: string;
}

function CvProjectOptionsDropdown({ name }: Props) {
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const CV_PROJECT_OPTIONS: Action[] = [
    {
      title: "Update",
      callback: () => setOpenUpdateDialog(true),
    },
    {
      title: "Delete",
      callback: () => setOpenDeleteDialog(true),
    },
  ];

  return (
    <>
      {openUpdateDialog && (
        <UpdateCvProjectTrigger
          name={name}
          open={openUpdateDialog}
          setOpen={setOpenUpdateDialog}
        />
      )}
      {}
      <OptionsDropdown actions={CV_PROJECT_OPTIONS} />
    </>
  );
}

export default CvProjectOptionsDropdown;
