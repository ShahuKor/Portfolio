import StringLine from "./string-line";

interface SectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="relative scroll-mt-10 py-12 md:py-16">
      <StringLine />
      <h2 className="mb-8 text-lg font-semibold tracking-tight text-(--color-primary) md:text-xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
