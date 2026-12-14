function normalizeResps(resps: FormDataEntryValue | null) {
  if (!resps) return;
  return String(resps)
    .split(",")
    .map((resp: string) => resp.trim());
}

export { normalizeResps };
