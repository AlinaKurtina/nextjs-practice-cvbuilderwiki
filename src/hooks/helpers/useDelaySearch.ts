import { type Dispatch, type SetStateAction, useEffect, useMemo } from "react";

interface hookProps {
  setSearchQuery: Dispatch<SetStateAction<string>>;
  delay?: number;
}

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

export function useDelaySearch({ setSearchQuery, delay = 300 }: hookProps) {
  const setDebouncedSearchQuery = useMemo(
    () =>
      debounce((value: string) => {
        setSearchQuery(value);
      }, delay),
    [setSearchQuery, delay],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: setAction() functions are omitted from dep array
  useEffect(() => {
    return () => setDebouncedSearchQuery.cancel();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) =>
    setDebouncedSearchQuery(e.currentTarget.value);

  return { handleSearch };
}
