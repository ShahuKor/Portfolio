import Image from "next/image";
import { ReactNode } from "react";
import Section from "./section";

interface Role {
  title: string;
  from: string;
  to: string;
  points: ReactNode[];
}

interface Job {
  logo: string;
  name: string;
  location: string;
  roles: Role[];
  stack: string[];
}

const jobs: Job[] = [
  {
    logo: "/spanishpointlogo.png",
    name: "Spanish Point Technologies",
    location: "Dublin",
    roles: [
      {
        title: "Graduate Software QA Engineer",
        from: "[month]",
        to: "Present",
        points: ["[placeholder: what you do in this role]"],
      },
      {
        title: "Software Engineering Intern",
        from: "May '26",
        to: "[month]",
        points: [
          <>
            Built the API tests for the Members Portal of{" "}
            <a
              href="https://www.matchingengine.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
            >
              Matching Engine
            </a>
            . There was nothing there before, so I set it up from scratch.
          </>,
          "Azure login was blocking the tests, so I made Selenium log in like a normal person and grab the token.",
          "Every test class was logging in by itself, 10 seconds each. Now they all share one login, so it's 10 seconds for the whole run.",
          "Also fixed bugs that clients reported. Usually that meant digging through TypeScript, C#, SQL and Cosmos DB to find where it actually broke.",
        ],
      },
    ],
    stack: ["TypeScript", "C#", "SQL", "Cosmos DB", "Selenium"],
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
        points: [
          "Wrote APIs for an app that runs an agriculture business: sales, purchases, transport and users.",
          "Added roles and permissions, so people can only touch what they're supposed to.",
          "We were a team of 5. I worked on the backend, turning what the client asked for into actual services.",
        ],
      },
    ],
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
  },
];

export default function WorkExp() {
  return (
    <Section id="work" title="Where I've worked">
      <div className="flex flex-col gap-12">
        {jobs.map((job) => (
          <div key={job.name}>
            <div className="flex items-center gap-4 md:gap-5">
              <Image
                src={job.logo}
                className="size-12 shrink-0 rounded-md border border-neutral-300 bg-white dark:border-neutral-200/20"
                alt={`${job.name} logo`}
                height={60}
                width={60}
              />
              <div>
                <h3 className="font-semibold tracking-tight text-(--color-primary)">
                  {job.name}
                </h3>
                <p className="text-sm text-(--color-secondary)">
                  {job.location}
                </p>
              </div>
            </div>

            <div className="mt-4 md:pl-17">
              {job.roles.map((role, index) => (
                <div
                  key={role.title}
                  className={
                    job.roles.length > 1 ? "relative pb-6 pl-6 last:pb-0" : ""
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
                  <div className="mt-2 max-w-xl space-y-1.5 text-[15px] leading-normal text-(--color-secondary)">
                    {role.points.map((point, index) => (
                      <p key={index}>{point}</p>
                    ))}
                  </div>
                </div>
              ))}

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
    </Section>
  );
}
