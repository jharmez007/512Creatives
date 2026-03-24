"use client";

import { useEffect, useState } from "react";
import { PopupModal } from "react-calendly";
import { useCalendly } from "@/lib/calendly-context";

export default function CalendlyModal() {
  const { open, setOpen } = useCalendly();
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootElement(document.body);
  }, []);

  if (!rootElement) return null;

  return (
    <PopupModal
      url="https://calendly.com/your-username"
      open={open}
      onModalClose={() => setOpen(false)}
      rootElement={rootElement}
    />
  );
}