import { Container } from "./Container";
import Footer from "./footer";

// dashed side lines + footer, used by every page
export default function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <Container className="relative min-h-screen px-6 pt-24 md:px-8 md:pt-28">
      <div className="pointer-events-none absolute top-0 bottom-0 left-0 hidden border-l border-dashed border-neutral-300 md:block dark:border-neutral-200/20" />
      <div className="pointer-events-none absolute top-0 right-0 bottom-0 hidden border-r border-dashed border-neutral-300 md:block dark:border-neutral-200/20" />
      {children}
      <Footer />
    </Container>
  );
}
