"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useTheme } from "next-themes";
import { LuSunDim } from "react-icons/lu";
import { CiDark } from "react-icons/ci";
import { LarpButton } from "./larp";

const navItems = [
  { title: "Work", href: "/#work" },
  { title: "Projects", href: "/#projects" },
  { title: "About", href: "/about-me" },
  { title: "Blog", href: "/blogs" },
];

export const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const { scrollY } = useScroll();
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.nav
      initial={false}
      animate={{ boxShadow: scrolled ? "var(--shadow-custom)" : "none" }}
      className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-3xl items-center justify-between bg-white/80 px-6 py-2 backdrop-blur-sm md:px-8 dark:bg-black/80"
    >
      <Link href="/">
        <Image
          className="size-9 rounded-full"
          src="/profile.jpeg"
          alt="Shahu, back to home"
          height={40}
          width={40}
        />
      </Link>

      <div className="flex items-center">
        {navItems.map((item, index) => (
          <Link
            href={item.href}
            key={item.title}
            className="relative px-2 py-1 text-sm"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            {hovered === index && (
              <motion.span
                layoutId="hovered-span"
                className="absolute inset-0 rounded-md bg-neutral-100 dark:bg-neutral-800"
              />
            )}
            <span className="relative z-10">{item.title}</span>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <LarpButton />
        <button
          aria-label="Switch between light and dark"
          className="rounded-full border border-neutral-400 p-0.5 text-neutral-500 dark:border-neutral-500 dark:text-neutral-300"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <CiDark className="size-5 dark:hidden" />
          <LuSunDim className="hidden size-5 dark:block" />
        </button>
      </div>
    </motion.nav>
  );
};
