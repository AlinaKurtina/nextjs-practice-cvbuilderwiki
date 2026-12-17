export function buildPrintableHtml(element: HTMLElement): string {
  const styles = Array.from(
    document.querySelectorAll('style, link[rel="stylesheet"]'),
  )
    .map((node) => {
      if (node instanceof HTMLLinkElement && node.href) {
        return `<link rel="stylesheet" href="${node.href}" />`;
      }
      return node.outerHTML;
    })
    .join("\n");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        ${styles}
        <style>
          body { background: #ffffff !important; color: #1f1f1f !important; }
          .print\\:hidden { display: none !important; }
        </style>
      </head>
      <body>
        ${element.outerHTML}
      </body>
    </html>
  `;
}

export function downloadBase64Pdf(base64: string, filename = "cv.pdf") {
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
