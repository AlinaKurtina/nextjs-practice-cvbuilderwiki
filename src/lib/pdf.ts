function buildPrintableHtml(element: HTMLElement): string {
  const inlineCss = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules)
          .map((rule) => rule.cssText)
          .join("\n");
      } catch {
        return sheet.href ? `@import url("${sheet.href}");` : "";
      }
    })
    .join("\n");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          ${inlineCss}
          body {
            background: #ffffff !important;
            color: #1f1f1f !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .overflow-y-scroll,
          .overflow-auto,
          .overflow-hidden,
          .h-screen,
          .min-h-screen {
            height: auto !important;
            max-height: none !important;
            overflow: visible !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        </style>
      </head>
      <body>
        ${element.outerHTML}
      </body>
    </html>
  `;
}

function downloadBase64Pdf(base64: string, filename = "cv.pdf") {
  const cleanBase64 = base64.replace(/^data:application\/pdf;base64,/, "");
  const byteCharacters = atob(cleanBase64);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const blob = new Blob([new Uint8Array(byteNumbers)], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export { buildPrintableHtml, downloadBase64Pdf };
