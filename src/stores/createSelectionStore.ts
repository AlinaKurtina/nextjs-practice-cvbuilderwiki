import { create } from 'zustand';

interface SelectionState {
  areSelectable: boolean;
  selectedItems: string[];
  selectedItemsCount: number;
  setSelectable: (value: boolean) => void;
  toggleItem: (item: string) => void;
  clearSelection: () => void;
}

export const createSelectionStore = () =>
  create<SelectionState>((set) => ({
    areSelectable: false,
    selectedItems: [],
    selectedItemsCount: 0,
      
    setSelectable: (value) => set({ areSelectable: value }),
    
    toggleItem: (item) =>
      set((state) => {
        const currentlySelected = state.selectedItems.includes(item)
          ? state.selectedItems.filter((i) => i !== item)
          : [...state.selectedItems, item];

        return {
          selectedItems: currentlySelected,
          selectedItemsCount: currentlySelected.length,
        }
      }),
      
    clearSelection: () => set({ selectedItems: [], selectedItemsCount: 0 }),
  }));
