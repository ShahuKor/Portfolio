import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageFrame from "@/components/page-frame";
import { projects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Shahu Kor`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <PageFrame>
      <div className="pb-16">
        <Link
          href="/#projects"
          className="text-sm text-(--color-secondary) underline-offset-4 hover:underline"
        >
          ← All projects
        </Link>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-(--color-primary) md:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-base text-(--color-secondary) md:text-lg">
          {project.description}
        </p>
        <p className="mt-1 text-sm text-(--color-secondary)">{project.note}</p>

        <div className="mt-6 flex gap-5 text-sm font-medium text-(--color-primary)">
          <a
            href={project.githublink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-400 underline-offset-4"
          >
            Code
          </a>
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-400 underline-offset-4"
            >
              Website
            </a>
          )}
        </div>

        <Image
          src={project.src}
          alt={`${project.title} landing page`}
          width={1280}
          height={720}
          priority
          className="mt-10 h-auto w-full rounded-lg border border-neutral-200 dark:border-neutral-200/20"
        />

        <div className="mt-10 max-w-xl space-y-4 text-base leading-relaxed text-(--color-secondary)">
          {project.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-4 text-sm">
            <span className="text-(--color-primary)">Built with</span>{" "}
            {project.stack}
          </p>
        </div>

        {project.screenshots && (
          <div className="mt-14 flex flex-col gap-10">
            {project.screenshots.map((shot) => (
              <figure key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  width={1280}
                  height={800}
                  className="h-auto w-full rounded-lg border border-neutral-200 dark:border-neutral-200/20"
                />
                <figcaption className="mt-3 text-sm text-(--color-secondary)">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </PageFrame>
  );
}
