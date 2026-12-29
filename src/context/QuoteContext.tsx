"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ServiceItem } from "@/data/services";
import { useSound } from "./SoundContext";

interface QuoteContextValue {
  selectedIds: number[];
  toggleService: (id: number) => void;
  addService: (id: number) => void;
  removeService: (id: number) => void;
  clearAll: () => void;
  isSelected: (id: number) => boolean;
  drawerService: ServiceItem | null;
  openDrawer: (service: ServiceItem) => void;
  closeDrawer: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [drawerService, setDrawerService] = useState<ServiceItem | null>(null);
  const { playLock, playTick, playChime } = useSound();

  const toggleService = useCallback(
    (id: number) => {
      setSelectedIds((prev) => {
        if (prev.includes(id)) {
          playTick();
          return prev.filter((item) => item !== id);
        }
        playLock();
        return [...prev, id];
      });
    },
    [playLock, playTick]
  );

  const addService = useCallback(
    (id: number) => {
      setSelectedIds((prev) => {
        if (prev.includes(id)) return prev;
        playLock();
        return [...prev, id];
      });
    },
    [playLock]
  );

  const removeService = useCallback(
    (id: number) => {
      playTick();
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    },
    [playTick]
  );

  const clearAll = useCallback(() => {
    playTick();
    setSelectedIds([]);
  }, [playTick]);

  const isSelected = useCallback((id: number) => selectedIds.includes(id), [selectedIds]);

  const openDrawer = useCallback(
    (service: ServiceItem) => {
      playChime();
      setDrawerService(service);
    },
    [playChime]
  );

  const closeDrawer = useCallback(() => {
    playTick();
    setDrawerService(null);
  }, [playTick]);

  return (
    <QuoteContext.Provider
      value={{
        selectedIds,
        toggleService,
        addService,
        removeService,
        clearAll,
        isSelected,
        drawerService,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside QuoteProvider");
  }
  return ctx;
}
