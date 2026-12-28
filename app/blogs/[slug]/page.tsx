import { notFound } from "next/navigation";
import { getAllBlogs, getBlogBySlug } from "@/lib/blogs";
import { MDXRemote } from "next-mdx-remote/rsc";
import PageFrame from "@/components/page-frame";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  return {
    title: blog.title,
    description: blog.description,
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  return (
    <PageFrame>
      <div className="pb-12">
        <Link
          href="/blogs"
          className="text-sm text-(--color-secondary) underline-offset-4 hover:underline"
        >
          ← All posts
        </Link>
        <p className="mt-8 text-sm text-(--color-secondary)">{blog.date}</p>
        <div className="mt-2">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            width={900}
            height={200}
            className="h-40 w-full rounded-lg object-cover sm:h-60 lg:h-72"
          />
        </div>

        <h1 className="mt-4 mb-6 text-2xl font-bold tracking-tight text-(--color-primary) md:text-3xl">
          {blog.title}
        </h1>

        <article className="prose prose-sm prose-neutral dark:prose-invert max-w-none md:text-[15px]">
          <MDXRemote source={blog.content} />
        </article>
      </div>
    </PageFrame>
  );
}
