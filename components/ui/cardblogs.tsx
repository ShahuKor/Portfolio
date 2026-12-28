import Image from "next/image";
import Link from "next/link";

interface CardProps {
  src: string;
  title: string;
  description: string;
  slug: string;
  date: string;
}

export default function CardBlogs({
  src,
  title,
  description,
  slug,
  date,
}: CardProps) {
  return (
    <Link href={`/blogs/${slug}`} className="group">
      <div className="relative aspect-2/1 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-200/20">
        <Image
          src={src}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <p className="mt-3 text-xs text-(--color-secondary)">{date}</p>
      <h2 className="mt-1 text-[15px] font-semibold tracking-tight text-(--color-primary) underline-offset-4 group-hover:underline">
        {title}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-(--color-secondary)">
        {description}
      </p>
    </Link>
  );
}
