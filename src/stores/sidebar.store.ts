
import { create } from 'zustand';

interface SidebarStore {
  isOpen: boolean;

  toggleSidebar: () => void;
  setOpen: (value: boolean) => void;
}

export const useSidebarStore = create<SidebarStore>((set) => ({
  isOpen: true,
  isCollapsed: false,

  toggleSidebar: () =>
    set((state) => ({
      isOpen: !state.isOpen,
    })),

  setOpen: (value) =>
    set({ isOpen: value }),
  
}));
