import Link from "next/link";
import { resume } from "@/lib/links";

export const Hero = () => {
  return (
    <div className="pb-14 md:pb-20">
      <h1 className="text-4xl font-bold tracking-tight text-(--color-primary) md:text-5xl">
        Hey, I&apos;m Shahu.
      </h1>

      <div className="max-w-xl space-y-4 pt-6 text-base leading-relaxed text-(--color-secondary) md:text-lg">
        <p>
          I&apos;m a software engineer in Dublin. I build web apps, mostly the
          backend side, and lately a lot of AI stuff too.
        </p>
        <p>
          Right now I&apos;m at{" "}
          <a
            href="#work"
            className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
          >
            Spanish Point
          </a>
          , working as a Graduate Software QA Engineer.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 text-sm font-medium">
        <a
          href="#contact"
          className="rounded-md bg-neutral-900 px-3 py-1.5 text-neutral-100 transition-colors hover:bg-neutral-700 dark:bg-neutral-200 dark:text-neutral-800 dark:hover:bg-neutral-400"
        >
          Say hi
        </a>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-neutral-200 px-3 py-1.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)] dark:border-neutral-300/30 dark:bg-neutral-50/5 dark:shadow-[inset_2px_4px_4px_rgba(255,255,255,0.06)] dark:hover:shadow-[inset_0_2px_4px_rgba(255,255,255,0.12)]"
        >
          Resume / CV
        </a>
        <Link
          href="/about-me"
          className="ml-2 text-(--color-primary) underline-offset-4 hover:underline"
        >
          More about me
        </Link>
      </div>
    </div>
  );
};
