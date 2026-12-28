import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Larp } from "./larp";
import Section from "./section";

export const Projects = () => {
  return (
    <Section
      id="projects"
      title="Things I've built"
      larp="Industries I've transformed"
    >
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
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
            <h3 className="mt-3 text-[15px] font-semibold tracking-tight text-(--color-primary) underline-offset-4 group-hover:underline">
              {project.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-(--color-secondary)">
              <Larp text={project.larp}>{project.description}</Larp>
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
};
