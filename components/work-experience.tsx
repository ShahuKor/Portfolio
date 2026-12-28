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
  about?: ReactNode;
  roles: Role[];
  points: ReactNode[];
  stack: string[];
}

// makes the main bit of a point easier to spot
const Mark = ({ children }: { children: ReactNode }) => (
  <span className="font-medium text-(--color-primary)">{children}</span>
);

const jobs: Job[] = [
  {
    logo: "/spanishpointlogo.png",
    name: "Spanish Point Technologies",
    location: "Dublin",
    about: (
      <>
        I work on{" "}
        <a
          href="https://www.matchingengine.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
        >
          Matching Engine
        </a>
        , a product of Spanish Point. Music rights organisations use it to match
        music to the people who own it and work out who gets paid. I work with
        multiple music societies, and the data is huge, from millions to
        billions of music usage records per client.
      </>
    ),
    roles: [
      {
        title: "Graduate Software QA Engineer",
        from: "Sept '26",
        to: "Present",
      },
      {
        title: "Software Engineering Intern",
        from: "May '26",
        to: "Aug '26",
      },
    ],
    points: [
      <>
        Built the{" "}
        <Mark>API test framework for the Matching Engine Members Portal</Mark>{" "}
        from scratch. The portal had no API tests before this. Now there are
        almost 40, and I also set them up to run in our deployment pipeline on
        dev, QA and staging.
      </>,
      <>
        <Mark>Fixed production bugs</Mark> in the React and TypeScript frontend
        and the C# / .NET backend. Also resolved DevOps issues in our Azure
        pipelines and deployments.
      </>,
      <>
        Roughly doubled the automation coverage for{" "}
        <Mark>royalty allocation</Mark>, the part that works out how the money
        gets split. It&apos;s one of the hardest areas of the product, with a
        lot of rules and calculation logic, which means a lot of edge cases and
        heavy regression testing. Also refactored the old tests and optimised
        the whole setup so they run faster.
      </>,
      <>
        Handle the <Mark>regression validation</Mark> for the entire allocation
        logic every sprint, and regularly add new API test scenarios based on
        production bugs.
      </>,
      <>
        Built a <Mark>load testing framework</Mark> in Python with Locust, and
        used it to compare search on Cosmos DB and Databricks with 10, 50 and
        100 concurrent users. Also ran it on a client&apos;s UAT environment
        with 500M+ records. My scripts turn all the runs into one clean Excel
        report, with averages, failed requests and more.
      </>,
      <>
        Investigate <Mark>client-reported issues</Mark> in royalty allocation,
        tracing them through the Spark code in Databricks to find the root
        cause, then fixing it or proposing a fix.
      </>,
    ],
    stack: [
      "TypeScript",
      "React",
      "C# / .NET",
      "Python",
      "SQL Server",
      "Cosmos DB",
      "Databricks",
      "Azure",
      "Azure DevOps",
      "Cypress",
      "Selenium",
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
    points: [
      "Built REST APIs in Node.js and PostgreSQL for a resource management platform used by an agriculture business, covering sales, purchases, transport and users.",
      "Implemented role-based access control across the platform.",
      "Worked in a team of 5, turning client requirements into backend services.",
    ],
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
  },
];

export default function WorkExp() {
  return (
    <Section id="work" title="Where I've worked">
      <InterviewBubble>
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
                      job.roles.length > 1 ? "relative pb-3 pl-6 last:pb-0" : ""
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

                <div className="mt-4 max-w-xl space-y-2.5 text-[15px] leading-normal text-(--color-secondary)">
                  {job.about && <p>{job.about}</p>}
                  {job.points.map((point, index) => (
                    <p key={index}>{point}</p>
                  ))}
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
