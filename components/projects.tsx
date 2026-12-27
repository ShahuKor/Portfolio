import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import Section from "./section";

export const Projects = () => {
  return (
    <Section id="projects" title="Things I've built">
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group"
          >
            <div className="relative aspect-2/1 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-200/20">
              <Image
                src={project.src}
                alt={`${project.title} landing page`}
                fill
                className="object-cover object-left"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <h3 className="mt-4 font-semibold tracking-tight text-(--color-primary) underline-offset-4 group-hover:underline">
              {project.title}
            </h3>
            <p className="mt-1 text-[15px] leading-relaxed text-(--color-secondary)">
              {project.description}
            </p>
            <p className="mt-1 text-sm text-neutral-400 dark:text-neutral-500">
              {project.note}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
};
