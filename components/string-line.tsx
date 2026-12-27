"use client";
import { useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

const flat = "M0 20.5 H3000";

// dashed line that plucks like a string when the mouse crosses it
export default function StringLine() {
  const path = useRef<SVGPathElement>(null);
  const pull = useRef({ x: 0, y: 0, width: 0, direction: 0 });
  const reducedMotion = useReducedMotion();

  const draw = (y: number) => {
    const { x, width } = pull.current;
    path.current?.setAttribute(
      "d",
      `M0 20.5 Q${x} ${20.5 + y * 2} ${width} 20.5`,
    );
  };

  const handleMove = (e: React.MouseEvent) => {
    if (reducedMotion) return;
    const box = e.currentTarget.getBoundingClientRect();
    const distance = e.clientY - box.top - 20;

    // remember which side the mouse came from
    if (pull.current.direction === 0) {
      pull.current.direction = e.movementY > 0 ? 1 : -1;
    }
    const { direction } = pull.current;

    pull.current.x = e.clientX - box.left;
    pull.current.width = box.width;
    // only bend once the mouse has crossed the line
    pull.current.y = Math.max(0, distance * direction) * direction;
    draw(pull.current.y);
  };

  const handleLeave = () => {
    if (reducedMotion) return;
    animate(pull.current.y, 0, {
      type: "spring",
      stiffness: 900,
      damping: 9,
      onUpdate: draw,
      onComplete: () => path.current?.setAttribute("d", flat),
    });
    pull.current.y = 0;
    pull.current.direction = 0;
  };

  return (
    <div
      aria-hidden="true"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="absolute -top-5 -right-3 -left-3 h-10 md:-right-12 md:-left-12"
    >
      <svg className="h-full w-full text-neutral-300 dark:text-neutral-200/20">
        <path
          ref={path}
          d={flat}
          fill="none"
          stroke="currentColor"
          strokeDasharray="3 3"
        />
      </svg>
    </div>
  );
}
