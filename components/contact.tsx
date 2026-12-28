import { email, socials } from "@/lib/links";
import { Larp } from "./larp";
import Section from "./section";

export default function Contact() {
  return (
    <Section id="contact" title="Say hi" larp="Let's align">
      <p className="max-w-xl text-sm leading-relaxed text-(--color-secondary)">
        <Larp text="I'm always open to connecting with fellow agent-first leaders. Please allow up to four seconds for my inbox agent to understand your vision.">
          Work stuff, project stuff, a movie I should watch, all good. Just
          email me.
        </Larp>
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-block text-lg font-semibold tracking-tight text-(--color-primary) underline decoration-neutral-400 decoration-dashed underline-offset-8 hover:decoration-solid md:text-2xl"
      >
        {email}
      </a>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {socials.map((social) => (
          <a
            key={social.title}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--color-secondary) underline-offset-4 hover:underline"
          >
            {social.title}
          </a>
        ))}
      </div>
    </Section>
  );
}
