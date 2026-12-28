import Image from "next/image";
import { ReactNode } from "react";
import InterviewBubble from "./interview-bubble";
import Section from "./section";

interface Role {
  title: string;
  from: string;
  to: string;
}

interface Job {
  logo: string;
  name: string;
  location: string;
  description: ReactNode;
  roles: Role[];
  stack: string[];
}

const jobs: Job[] = [
  {
    logo: "/spanishpointlogo.png",
    name: "Spanish Point Technologies",
    location: "Dublin",
    description: (
      <>
        <p>
          I work on{" "}
          <a
            href="https://www.matchingengine.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
          >
            Matching Engine
          </a>
          , a product of Spanish Point. Music rights organisations use it to
          match music to the people who own it and work out who gets paid. The
          data is huge, from millions to billions of records per client.
        </p>
        <p>
          I started as an intern, mostly writing Cypress UI tests in TypeScript.
          Now I do everything, building test frameworks, increasing automation
          coverage, fixing bugs in the React frontend and the .NET backend, and
          debugging a lot of Spark code in Databricks.
        </p>
        <p>
          I built the API test project for our Matching Engine Members Portal,
          and a load testing framework in Python that we ran on 500M+ records to
          get performance insights. I also work a lot on royalty allocation, one
          of the hardest parts of the product, and handle client deployments
          every sprint.
        </p>
      </>
    ),
    roles: [
      {
        title: "Graduate Software QA Engineer",
        from: "Sept '26",
        to: "Present",
      },
      {
        title: "Intern",
        from: "May '26",
        to: "Aug '26",
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "C# / .NET",
      "Python",
      "SQL Server",
      "Cosmos DB",
      "Databricks",
      "Azure Data Factory",
      "Azure Functions",
      "Azure DevOps",
      "Cypress",
      "Locust",
    ],
  },
  {
    logo: "/Technetzlogo600.png",
    name: "TechNetz Solutions",
    location: "India",
    roles: [
      {
        title: "Software Developer Intern",
        from: "Aug '24",
        to: "Jan '25",
      },
    ],
    description: (
      <p>
        Mostly, I built REST APIs in Node.js and PostgreSQL backend for a
        platform that an agriculture business uses to manage its sales,
        purchases and transport. I worked on the backend in a team of 5.
      </p>
    ),
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
  },
];

export default function WorkExp() {
  return (
    <Section id="work" title="Where I've worked">
      <InterviewBubble>
        <div className="flex flex-col gap-9">
          {jobs.map((job) => (
            <div key={job.name}>
              <div className="flex items-center gap-4 md:gap-5">
                <Image
                  src={job.logo}
                  className="size-11 shrink-0 rounded-md border border-neutral-300 bg-white dark:border-neutral-200/20"
                  alt={`${job.name} logo`}
                  height={60}
                  width={60}
                />
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight text-(--color-primary)">
                    {job.name}
                  </h3>
                  <p className="text-sm text-(--color-secondary)">
                    {job.location}
                  </p>
                </div>
              </div>

              <div className="mt-4 md:pl-16">
                <div>
                  {job.roles.map((role, index) => (
                    <div
                      key={role.title}
                      className={
                        job.roles.length > 1
                          ? "relative pl-6 not-last:pb-3"
                          : ""
                      }
                    >
                      {/* timeline */}
                      {job.roles.length > 1 && (
                        <>
                          {index < job.roles.length - 1 && (
                            <div className="absolute top-2 -bottom-2 left-1 border-l-2 border-dotted border-neutral-300 dark:border-neutral-700" />
                          )}
                          <div
                            className={`absolute top-1.5 left-0 size-2.5 rounded-full border-2 border-neutral-500 ${index === 0 ? "bg-neutral-500" : "bg-white dark:bg-black"}`}
                          />
                        </>
                      )}

                      <div className="flex flex-col justify-between text-sm sm:flex-row">
                        <h4 className="font-medium text-(--color-primary)">
                          {role.title}
                        </h4>
                        <p className="text-(--color-secondary)">
                          {role.from} - {role.to}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-(--color-secondary)">
                  {job.description}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-dashed border-neutral-300 px-2 py-0.5 text-xs text-(--color-secondary) dark:border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </InterviewBubble>
    </Section>
  );
}
