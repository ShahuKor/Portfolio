import Image from "next/image";
import { ReactNode } from "react";
import InterviewBubble from "./interview-bubble";
import { Larp } from "./larp";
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
    name: "Spanish Point",
    location: "Dublin, Ireland",
    description: (
      <>
        <p>
          <Larp text="I stopped thinking in code and started thinking in agents. A planner agent sets the direction, a builder agent ships it, and a critic agent reminds the builder agent to think bigger.">
            I work on{" "}
            <a
              href="https://www.matchingengine.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
            >
              Matching Engine
            </a>
            , a complex product that helps music societies match music and
            distribute royalties to its owners.
          </Larp>
        </p>
        <p>
          <Larp text="My agents have agents. Every morning 40 of them join standup. There are no blockers, because I have an agent for blockers. My role is to provide vision, context and a system prompt. I have automated my calendar, my inbox and my gratitude practice, which frees up six hours a day for prompting.">
            Day to day, I fix bugs across the React frontend, the .NET backend
            and the Spark code in Databricks. I also build and optimise the
            automation coverage across the product with UI, API and load tests,
            and manage client deployments end to end.
          </Larp>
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
    location: "Nashik, India",
    roles: [
      {
        title: "Software Developer Intern",
        from: "Aug '24",
        to: "Jan '25",
      },
    ],
    description: (
      <p>
        <Larp text="This is where I discovered agents, before agents existed. Back then we called them functions. I was early.">
          I built REST APIs in Node.js and PostgreSQL for a platform that an
          agriculture business uses to manage its sales, purchases and
          transport.
        </Larp>
      </p>
    ),
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
  },
];

const larpStack = [
  "Multi-agent orchestration",
  "Prompt architecture",
  "Context engineering",
  "Agentic Agile",
  "Vibe coding",
  "MCP for everything",
  "Autonomous standups",
  "Rust",
  "Agent mentorship",
  "Human in the loop",
  "Thought leadership",
  "AGI readiness",
];

export default function WorkExp() {
  return (
    <Section
      id="work"
      title="Where I've worked"
      larp="Where I've created impact"
    >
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
                  {job.stack.map((tech, index) => (
                    <span
                      key={tech}
                      className="rounded-md border border-dashed border-neutral-300 px-2 py-0.5 text-xs text-(--color-secondary) dark:border-neutral-700"
                    >
                      <Larp text={larpStack[index]}>{tech}</Larp>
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
