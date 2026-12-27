import { email, socials } from "@/lib/links";
import Section from "./section";

export default function Contact() {
  return (
    <Section id="contact" title="Say hi">
      <p className="max-w-xl text-[15px] leading-relaxed text-(--color-secondary)">
        Work stuff, project stuff, a movie I should watch, all good. Just email
        me.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-5 inline-block text-xl font-semibold tracking-tight text-(--color-primary) underline decoration-neutral-400 decoration-dashed underline-offset-8 hover:decoration-solid md:text-3xl"
      >
        {email}
      </a>
      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
