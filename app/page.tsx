import Contact from "@/components/contact";
import { Hero } from "@/components/hero";
import PageFrame from "@/components/page-frame";
import { Projects } from "@/components/projects";
import WorkExp from "@/components/work-experience";

export default function Home() {
  return (
    <PageFrame>
      <Hero />
      <WorkExp />
      <Projects />
      <Contact />
    </PageFrame>
  );
}
