import { beforeEach, describe, expect, it } from "vitest";
import useLanguagesStore from "@/app/(protected)/employees/[employeeId]/languages/stores";
import { createSelectionStore } from "@/stores/createSelectionStore";

describe("createSelectionStore", () => {
  let useTestStore: ReturnType<typeof createSelectionStore>;

  beforeEach(() => {
    useTestStore = createSelectionStore();
  });

  it("initializes with default state", () => {
    const state = useTestStore.getState();

    expect(state.areSelectable).toBe(false);
    expect(state.selectedItems).toEqual([]);
    expect(state.selectedItemsCount).toBe(0);
  });

  it("updates areSelectable via setSelectable", () => {
    useTestStore.getState().setSelectable(true);
    expect(useTestStore.getState().areSelectable).toBe(true);

    useTestStore.getState().setSelectable(false);
    expect(useTestStore.getState().areSelectable).toBe(false);
  });

  it("adds and removes items and updates selectedItemsCount via toggleItem", () => {
    const { toggleItem } = useTestStore.getState();

    toggleItem("English");
    expect(useTestStore.getState().selectedItems).toEqual(["English"]);
    expect(useTestStore.getState().selectedItemsCount).toBe(1);

    toggleItem("Spanish");
    expect(useTestStore.getState().selectedItems).toEqual([
      "English",
      "Spanish",
    ]);
    expect(useTestStore.getState().selectedItemsCount).toBe(2);

    toggleItem("English");
    expect(useTestStore.getState().selectedItems).toEqual(["Spanish"]);
    expect(useTestStore.getState().selectedItemsCount).toBe(1);
  });

  it("resets selectedItems and selectedItemsCount via clearSelection", () => {
    const { toggleItem, clearSelection } = useTestStore.getState();

    toggleItem("English");
    toggleItem("French");
    expect(useTestStore.getState().selectedItemsCount).toBe(2);

    clearSelection();
    expect(useTestStore.getState().selectedItems).toEqual([]);
    expect(useTestStore.getState().selectedItemsCount).toBe(0);
  });
});

describe("useLanguagesStore", () => {
  beforeEach(() => {
    useLanguagesStore.setState({
      areSelectable: false,
      selectedItems: [],
      selectedItemsCount: 0,
    });
  });

  it("creates an independent Zustand store instance", () => {
    useLanguagesStore.getState().toggleItem("German");

    expect(useLanguagesStore.getState().selectedItems).toEqual(["German"]);
    expect(useLanguagesStore.getState().selectedItemsCount).toBe(1);
  });
});
