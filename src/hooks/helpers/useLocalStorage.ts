export function useLocalStorage() {
  const isServer = typeof window === "undefined";

  const setNewItem = (key: string, value: unknown) => {
    if (isServer) return;
    localStorage.setItem(key, JSON.stringify(value));
  };

  const getNewItem = <T = unknown>(key: string): T | null => {
    if (isServer) return null;
    const item = localStorage.getItem(key);
    if (item === null) return null;
    try {
      return JSON.parse(item) as T;
    } catch {
      return item as unknown as T;
    }
  };

  const removeSomeItem = (key: string) => {
    if (isServer) return;
    localStorage.removeItem(key);
  };

  const clearStorage = () => {
    if (isServer) return;
    localStorage.clear();
  };

  return { setNewItem, getNewItem, removeSomeItem, clearStorage };
}