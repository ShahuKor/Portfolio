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
        <div className="pb-14 md:pb-20">
          <h1 className="text-3xl font-bold tracking-tight text-(--color-primary) md:text-4xl">
            About me
          </h1>
          <div className="max-w-xl space-y-4 pt-6 text-base leading-relaxed text-(--color-secondary)">
            <p>
              I&apos;m from India and came to Dublin in 2025 for a master&apos;s
              at UCD. Now I work at Spanish Point.
            </p>
            <p>
              I like knowing how things work underneath, so I usually end up on
              the backend. TypeScript and Node are home. I can do the frontend
              too, I made this site.
            </p>
            <p>
              Lately I&apos;ve been playing with AI agents and RAG. What I like
              is that most of it turns out to be normal software: queues,
              databases, and things failing at the wrong time.
            </p>
            <p>
              When I&apos;m not coding I play keyboard, watch a lot of movies
              and way too much YouTube.
            </p>
            <p>[placeholder: something only you would write here]</p>
          </div>
        </div>
      </InterviewBubble>

      <Section title="Where I studied">
        <div className="flex flex-col gap-8">
          {education.map((item) => (
            <Education key={item.institute} {...item} />
          ))}
        </div>
      </Section>
    </PageFrame>
  );
}
