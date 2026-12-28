import type { Metadata } from "next";
import InterviewBubble from "@/components/interview-bubble";
import PageFrame from "@/components/page-frame";
import Section from "@/components/section";
import Education from "@/components/ui/education";

export const metadata: Metadata = {
  title: "About | Shahu Kor",
  description: "A bit about me, what I like building and where I studied.",
};

const education = [
  {
    logo: "/ucdlogo.png",
    institute: "University College Dublin",
    degree: "MSc Computer Science",
    location: "Ireland",
    from: "Sept '25",
    to: "Aug '26",
  },
  {
    logo: "/metlogo.png",
    institute: "MET Bhujbal Knowledge City",
    degree: "B.E. Computer Engineering",
    location: "India",
    from: "June '20",
    to: "Aug '24",
  },
];

export default function Page() {
  return (
    <PageFrame>
      <InterviewBubble>
        <div className="pb-10 md:pb-12">
          <h1 className="text-2xl font-bold tracking-tight text-(--color-primary) md:text-3xl">
            About me
          </h1>
          <div className="max-w-xl space-y-3 pt-4 text-[15px] leading-relaxed text-(--color-secondary)">
            <p>
              I&apos;m from India and came to Dublin in 2025 for a master&apos;s
              at UCD. Now I work at Spanish Point.
            </p>
            <p>
              I started by teaching myself TypeScript and Node.js. At work I had
              to learn C# and .NET, and now that&apos;s what I use the most.
              Spark, Databricks and a lot of the Azure services were new to me
              too.
            </p>
            <p>
              Most of my day goes into writing automation code and fixing bugs
              across the stack. It changed how I code. Now whenever I change
              something, I think about what else it could break. With so much
              code being written by AI these days, I think you really need to
              understand what you&apos;re shipping.
            </p>
            <p>
              I&apos;m curious about complex systems and like figuring out how
              they work. That&apos;s how I ended up working on the matching
              itself, one of the most complex parts of Matching Engine.
            </p>
            <p>
              In my own projects I&apos;ve been building with AI, mostly agents
              and RAG. I use AI every day, but I think writing code is the least
              you can do with it. I&apos;d rather use it to build tools that
              take care of the repetitive work.
            </p>
            <p>
              When I&apos;m not coding, I play keyboard and watch a lot of
              YouTube.
            </p>
          </div>
        </div>
      </InterviewBubble>

      <Section title="Where I studied">
        <div className="flex flex-col gap-6">
          {education.map((item) => (
            <Education key={item.institute} {...item} />
          ))}
        </div>
      </Section>
    </PageFrame>
  );
}
