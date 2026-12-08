import { create } from 'zustand';

interface SelectionState {
  areSelectable: boolean;
  selectedItems: string[];
  setSelectable: (value: boolean) => void;
  toggleItem: (item: string) => void;
  clearSelection: () => void;
}

export const createSelectionStore = () =>
  create<SelectionState>((set) => ({
    areSelectable: false,
    selectedItems: [],
      
    setSelectable: (value) => set({ areSelectable: value }),
    
    toggleItem: (item) =>
      set((state) => ({
        selectedItems: state.selectedItems.includes(item)
          ? state.selectedItems.filter((i) => i !== item)
          : [...state.selectedItems, item],
      })),
      
    clearSelection: () => set({ selectedItems: [] }),
  }));
