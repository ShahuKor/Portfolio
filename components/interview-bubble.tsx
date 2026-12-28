"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLarp } from "./larp";

// shows a small label when the mouse stays still over the children
export default function InterviewBubble({
  children,
}: {
  children: React.ReactNode;
}) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const { larp } = useLarp();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const hide = () => {
    clearTimeout(timer.current);
    setPosition(null);
  };

  const handleMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hide();
    // keep the label inside the screen
    const x = Math.min(Math.max(e.clientX, 150), window.innerWidth - 150);
    const y = e.clientY;
    timer.current = setTimeout(() => setPosition({ x, y }), 600);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div onPointerMove={handleMove} onPointerLeave={hide}>
      {children}
      <AnimatePresence>
        {position && (
          <motion.div
            key={`${position.x}-${position.y}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ left: position.x, top: position.y }}
            className="pointer-events-none fixed z-50"
          >
            <div className="absolute bottom-3 left-0 -translate-x-1/2 rounded-xl border border-neutral-600 bg-neutral-800 px-3 py-1.5 text-xs whitespace-nowrap text-white">
              {larp
                ? "Shall our agents find a time to align?"
                : "Let's discuss this in depth in an interview?"}
              <span className="absolute -bottom-1.5 left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-r border-b border-neutral-600 bg-neutral-800" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
