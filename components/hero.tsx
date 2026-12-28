import Link from "next/link";
import { Larp } from "./larp";
import { resume } from "@/lib/links";

export const Hero = () => {
  return (
    <div className="pb-10 md:pb-12">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-primary) md:text-4xl">
        <Larp text="I'm Shahu. Visionary. Builder. Rustacean.">
          Hey, I&apos;m Shahu.
        </Larp>
      </h1>

      <div className="max-w-xl space-y-3 pt-4 text-[15px] leading-relaxed text-(--color-secondary)">
        <p>
          <Larp text="Founder @ DiffSense. Founder @ CutThatPart. Founder @ Prysm. Founder @ Quib. AI-native 10x engineer architecting the future of synergy 🚀">
            I&apos;m a software engineer based in Dublin. I&apos;m interested in
            web development and backend development.
          </Larp>
        </p>
        <p>
          <Larp text="Currently rewriting this page in Rust. Performance is a mindset.">
            Right now I work at{" "}
            <a
              href="https://www.spanishpoint.ie/"
              className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
            >
              Spanish Point.
            </a>
          </Larp>
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 text-[13px] font-medium">
        <a
          href="#contact"
          className="rounded-md bg-neutral-900 px-3 py-1.5 text-neutral-100 transition-colors hover:bg-neutral-700 dark:bg-neutral-200 dark:text-neutral-800 dark:hover:bg-neutral-400"
        >
          <Larp text="Synergise">Say hi</Larp>
        </a>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-neutral-200 px-3 py-1.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)] dark:border-neutral-300/30 dark:bg-neutral-50/5 dark:shadow-[inset_2px_4px_4px_rgba(255,255,255,0.06)] dark:hover:shadow-[inset_0_2px_4px_rgba(255,255,255,0.12)]"
        >
          <Larp text="My legacy">Resume / CV</Larp>
        </a>
        <Link
          href="/about-me"
          className="ml-2 text-(--color-primary) underline-offset-4 hover:underline"
        >
          <Larp text="My journey">More about me</Larp>
        </Link>
      </div>
    </div>
  );
};
