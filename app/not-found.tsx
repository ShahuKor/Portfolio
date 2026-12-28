import Link from "next/link";
import PageFrame from "@/components/page-frame";

export default function NotFound() {
  return (
    <PageFrame>
      <div className="pt-10 pb-24">
        <h1 className="text-2xl font-bold tracking-tight text-(--color-primary) md:text-3xl">
          Nothing here
        </h1>
        <p className="mt-3 text-[15px] text-(--color-secondary)">
          Either the link is wrong or I deleted the page. Could be both.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-(--color-primary) underline decoration-neutral-400 underline-offset-4"
        >
          Go home
        </Link>
      </div>
    </PageFrame>
  );
}
