"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import OptionsDropdown from "@/components/common/OptionsDropdown";
import type { Action, CvData } from "@/types";
import DeleteCvTrigger from "./DeleteCvTrigger";
import UpdateCvTrigger from "./UpdateCvTrigger";

function CvOptionsDropdown({
  name,
  education,
  description,
  id,
}: Partial<CvData>) {
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const router = useRouter();

  const CV_ACTIONS: Action[] = [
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
      <OptionsDropdown actions={CV_ACTIONS} />
    </>
  );
}

export default CvOptionsDropdown;
