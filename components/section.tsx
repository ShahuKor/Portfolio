import StringLine from "./string-line";

interface SectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="relative scroll-mt-10 py-8 md:py-10">
      <StringLine />
      <h2 className="mb-5 text-base font-semibold tracking-tight text-(--color-primary) md:text-lg">
        {title}
      </h2>
      {children}
    </section>
  );
}
