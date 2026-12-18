function buildPagination(
  totalPages: number | undefined,
  currentPage: number,
): (number | "...")[] {
  if (typeof totalPages === "undefined") return [];

  const pages = Array.from(
    new Set(
      [1, currentPage - 1, currentPage, currentPage + 1, totalPages].filter(
        (p) => p >= 1 && p <= totalPages,
      ),
    ),
  ).sort((a, b) => a - b);

  const visiblePages: (number | "...")[] = [];
  for (let i = 0; i < pages.length; i++) {
    const curr = pages[i];
    const prev = pages[i - 1];

    if (typeof prev !== "undefined") {
      if (curr - prev === 2) visiblePages.push(prev + 1);
      else if (curr - prev > 2) visiblePages.push("...");
    }
    visiblePages.push(curr);
  }

  return visiblePages;
}

export { buildPagination };
