"use client";

import { ReactNode, createContext, useContext, useRef } from "react";
import { StoreApi, useStore } from "zustand";
import { createStore } from "zustand/vanilla";

// App State Interface
interface AppState {
  // Sidebar state
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // User preferences
  theme: "light" | "dark" | "system";
  
  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapse: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
}

// Create store
const createAppStore = () =>
  createStore<AppState>((set) => ({
    // Initial state
    sidebarOpen: false,
    sidebarCollapsed: false,
    theme: "dark",
    
    // Actions
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleSidebarCollapse: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    setTheme: (theme) => set({ theme }),
  }));

// Context
const AppStoreContext = createContext<StoreApi<AppState> | null>(null);

// Provider
interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const storeRef = useRef<StoreApi<AppState>>();
  
  if (!storeRef.current) {
    storeRef.current = createAppStore();
  }
  
  return (
    <AppStoreContext.Provider value={storeRef.current}>
      {children}
    </AppStoreContext.Provider>
  );
}

// Hook to use the store
export function useAppStore<T>(selector: (state: AppState) => T): T {
  const store = useContext(AppStoreContext);
  
  if (!store) {
    throw new Error("useAppStore must be used within a StoreProvider");
  }
  
  return useStore(store, selector);
}

// Convenience hooks
export const useSidebarOpen = () => useAppStore((state) => state.sidebarOpen);
export const useSidebarCollapsed = () => useAppStore((state) => state.sidebarCollapsed);
export const useToggleSidebar = () => useAppStore((state) => state.toggleSidebar);
export const useSetSidebarOpen = () => useAppStore((state) => state.setSidebarOpen);
export const useToggleSidebarCollapse = () => useAppStore((state) => state.toggleSidebarCollapse);
