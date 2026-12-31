"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { readFeeDetails } from "@/lib/fee-details";

// Fills the filing form with what the visitor entered in a fee calculator.
// The form's inputs are uncontrolled, so setting their values is enough;
// anything already typed is left alone.
export function FeeDetailsPrefill({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const details = readFeeDetails();
    if (!details) return;
    const fill = (name: string, value: string) => {
      const field = root.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`);
      if (field && !field.value) field.value = value;
    };
    fill("amount", details.amount);
    fill("feeDetails", details.summary);
  }, []);
  return <div ref={root}>{children}</div>;
}
