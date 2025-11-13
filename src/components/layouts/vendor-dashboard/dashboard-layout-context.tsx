"use client";

import {
  useState,
  useContext,
  useCallback,
  createContext,
  PropsWithChildren
} from "react";

const TOP_HEADER_AREA = 70;

interface ContextProps {
  COMPACT: boolean;
  TOP_HEADER_AREA: number;
  sidebarCompact: boolean;
  isSidebarHover: boolean;
  showMobileSideBar: boolean;
  handleOpenMobileSidebar: () => void;
  handleCloseMobileSidebar: () => void;
  handleSidebarCompactToggle: () => void;
  handleSidebarHover: (value: boolean) => void;
}

const LayoutContext = createContext({} as ContextProps);

export function useLayout() {
  const context = useContext(LayoutContext);

  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }

  return context;
}

export function LayoutProvider({ children }: PropsWithChildren) {
  const [isSidebarHover, setIsSidebarHover] = useState(false);
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [showMobileSideBar, setShowMobileSideBar] = useState(false);

  // HANDLE SIDE BAR TOGGLE FOR LARGE DEVICE
  const handleSidebarCompactToggle = useCallback(() => {
    setSidebarCompact((state) => !state);
  }, []);

  // HANDLE SIDE BAR OPEN FOR SMALL DEVICE
  const handleOpenMobileSidebar = useCallback(() => {
    setShowMobileSideBar(true);
  }, []);

  // HANDLE SIDE BAR CLOSE FOR SMALL DEVICE
  const handleCloseMobileSidebar = useCallback(() => {
    setShowMobileSideBar(false);
  }, []);

  // HANDLE DASHBOARD SIDE BAR HOVER
  const handleSidebarHover = useCallback((value: boolean) => {
    setIsSidebarHover(value);
  }, []);

  const COMPACT = sidebarCompact && !isSidebarHover;

  return (
    <LayoutContext.Provider
      value={{
        COMPACT,
        TOP_HEADER_AREA,
        sidebarCompact,
        isSidebarHover,
        showMobileSideBar,
        handleSidebarHover,
        handleOpenMobileSidebar,
        handleCloseMobileSidebar,
        handleSidebarCompactToggle
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
}
