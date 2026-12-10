"use client";

import { createContext, useContext } from "react";

const PortraitStackContext = createContext(false);

export function PortraitStackProvider({ children }: { children: React.ReactNode }) {
  return (
    <PortraitStackContext.Provider value={true}>{children}</PortraitStackContext.Provider>
  );
}

export function usePortraitStack(): boolean {
  return useContext(PortraitStackContext);
}