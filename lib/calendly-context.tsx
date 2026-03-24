"use client";

import { createContext, useContext, useState } from "react";

type CalendlyContextType = {
  open: boolean;
  setOpen: (value: boolean) => void;
};

const CalendlyContext = createContext<CalendlyContextType | undefined>(
  undefined
);

export function CalendlyProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <CalendlyContext.Provider value={{ open, setOpen }}>
      {children}
    </CalendlyContext.Provider>
  );
}

export function useCalendly() {
  const context = useContext(CalendlyContext);
  if (!context) {
    throw new Error("useCalendly must be used within CalendlyProvider");
  }
  return context;
}