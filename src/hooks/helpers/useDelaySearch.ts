import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo } from "react";

function debounce<T extends (...args: never[]) => void>(
  func: T,
  delay: number,
) {
  let timeoutId: ReturnType<typeof setTimeout>;

  const fn = (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };

  fn.cancel = () => clearTimeout(timeoutId);

  return fn;
}

function useDelaySearch(paramKey = "search", delay = 300) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateURL = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(paramKey, value);
      } else {
        params.delete(paramKey);
      }
      params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`);
    },
    [paramKey, pathname, router, searchParams],
  );

  const debouncedSearch = useMemo(
    () => debounce(updateURL, delay),
    [updateURL, delay],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: setAction() functions are omitted from dep array
  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) =>
    debouncedSearch(e.currentTarget.value);

  return { handleSearch };
}

export default useDelaySearch;
