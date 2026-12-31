"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FeeInputsProvider } from "./fee-calculator";

export interface FeeTab {
  id: string;
  label: string;
  badge?: string;
  content: ReactNode;
}

// One tab for each mechanism, each with its own link (#arb-med-arb). On a
// phone the row scrolls sideways.
export function FeeTabs({ tabs }: { tabs: FeeTab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const follow = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (tabs.some((tab) => tab.id === id)) setActive(id);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
    // The tabs are fixed for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the chosen tab in sight in the scrolling row, without moving the page.
  useEffect(() => {
    const button = buttons.current[active];
    const row = button?.parentElement;
    if (button && row) row.scrollLeft = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
  }, [active]);

  function choose(id: string) {
    setActive(id);
    // replaceState: no jump to the panel, and Back leaves the page.
    window.history.replaceState(window.history.state, "", `#${id}`);
  }

  function onKeyDown(event: KeyboardEvent) {
    const index = tabs.findIndex((tab) => tab.id === active);
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const { id } = tabs[(next + tabs.length) % tabs.length];
    choose(id);
    buttons.current[id]?.focus();
  }

  return (
    <FeeInputsProvider>
      <div
        role="tablist"
        aria-label="Fees by mechanism"
        onKeyDown={onKeyDown}
        className="relative flex gap-2 overflow-x-auto pb-3 lg:flex-wrap"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(node) => {
              buttons.current[tab.id] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={tab.id === active}
            aria-controls={`fees-${tab.id}`}
            tabIndex={tab.id === active ? 0 : -1}
            onClick={() => choose(tab.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md border px-4 py-2.5 font-body text-sm font-medium transition-colors",
              tab.id === active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-canvas text-text-muted hover:text-text",
            )}
          >
            {tab.label}
            {tab.badge && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-semibold",
                  tab.id === active ? "bg-canvas text-text" : "bg-primary/15 text-primary-ink",
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`fees-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== active}
          className="mt-8"
        >
          {tab.content}
        </div>
      ))}
    </FeeInputsProvider>
  );
}
