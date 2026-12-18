import { useMutation } from "@apollo/client/react";
import type React from "react";
import { Button } from "@/components/ui/button";
import { EXPORT_PDF_MUTATION } from "@/gql/mutations/cvs/mutations";
import { buildPrintableHtml, downloadBase64Pdf } from "@/lib/pdf";

interface Props {
  contentRef: React.RefObject<HTMLDivElement | null>;
  fileName?: string;
}

function CvExportButton({ contentRef, fileName = "cv.pdf" }: Props) {
  const [exportPdf, { loading }] = useMutation(EXPORT_PDF_MUTATION);

  async function handleExport() {
    if (!contentRef.current) return;

    const html = buildPrintableHtml(contentRef.current);

    const { data } = await exportPdf({
      variables: {
        input: {
          html,
          // margin: {
          //   top: "20px",
          //   bottom: "20px",
          //   left: "20px",
          //   right: "20px",
          // },
        },
      },
    });

    if (data?.exportPdf) {
      downloadBase64Pdf(data.exportPdf, fileName);
    }
  }

  return (
    <Button
      variant={"outline"}
      className={
        "text-(--main-red) rounded-full shadow-none border-(--main-red) print:hidden"
      }
      disabled={loading}
      onClick={handleExport}
    >
      {loading ? "EXPORTING..." : "EXPORT PDF"}
    </Button>
  );
}

export default CvExportButton;
