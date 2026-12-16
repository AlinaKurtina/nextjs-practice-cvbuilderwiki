import { Button } from "@/components/ui/button";

function CvExportButton() {
  return (
    <Button
      variant={"outline"}
      className={
        "text-(--main-red) rounded-full shadow-none border-(--main-red)"
      }
    >
      EXPORT PDF
    </Button>
  );
}

export default CvExportButton;
