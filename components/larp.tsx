"use client";
import { createContext, useContext, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";

interface LarpValue {
  larp: boolean;
  toggle: (e: React.MouseEvent) => void;
}

const LarpContext = createContext<LarpValue>({ larp: false, toggle: () => {} });

export const useLarp = () => useContext(LarpContext);

export function LarpProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const pathname = usePathname();
  // only the home page has larp text
  const larp = on && pathname === "/";

  // a circle grows out of the button, and shrinks back when turned off
  const toggle = (e: React.MouseEvent) => {
    const next = !on;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm) {
      setOn(next);
      return;
    }

    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const circle = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${radius}px at ${x}px ${y}px)`,
    ];

    const root = document.documentElement;
    root.classList.toggle("larp-closing", !next);
    const transition = document.startViewTransition(() =>
      flushSync(() => setOn(next)),
    );
    transition.ready
      .then(() => {
        const animation = root.animate(
          { clipPath: next ? circle : circle.reverse() },
          {
            duration: 1000,
            easing: "cubic-bezier(0.7, 0, 0.2, 1)",
            fill: "both",
            pseudoElement: `::view-transition-${next ? "new" : "old"}(root)`,
          },
        );
        // clean up or it breaks the next one
        transition.finished.then(() => animation.cancel());
      })
      // clicked again before it started
      .catch(() => {});
  };

  return (
    <LarpContext value={{ larp, toggle }}>
      <div className={larp ? "larp" : ""}>
        {children}
        {larp && (
          <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-3 bg-neutral-900 px-4 py-2 text-xs text-white dark:bg-neutral-200 dark:text-neutral-900">
            <p>
              Larp mode is on. If you have a 20 hour screen time on LinkedIn,
              you will love everything written here.
            </p>
            <button onClick={toggle} className="shrink-0 font-medium underline">
              Make it stop
            </button>
          </div>
        )}
      </div>
    </LarpContext>
  );
}

// shows the normal children, or the larp text when larp mode is on
export function Larp({
  text,
  children,
}: {
  text?: string;
  children: React.ReactNode;
}) {
  const { larp } = useLarp();
  return larp && text ? text : children;
}

export function LarpButton() {
  const { larp, toggle } = useLarp();
  if (usePathname() !== "/") return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={larp}
      className="rounded-md border border-dashed border-neutral-400 px-2 py-0.5 text-xs text-(--color-secondary) hover:text-(--color-primary) aria-pressed:bg-neutral-800 aria-pressed:text-white dark:border-neutral-600 dark:aria-pressed:bg-neutral-200 dark:aria-pressed:text-black"
    >
      larp<span className="hidden sm:inline"> mode</span>
    </button>
  );
}
