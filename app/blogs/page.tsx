import type { Metadata } from "next";
import PageFrame from "@/components/page-frame";
import CardBlogs from "@/components/ui/cardblogs";
import { getAllBlogs } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Blog | Shahu Kor",
  description: "Things I learnt and wrote down.",
};

export default function BlogsPage() {
  const blogs = getAllBlogs();

  return (
    <PageFrame>
      <h1 className="text-3xl font-bold tracking-tight text-(--color-primary) md:text-4xl">
        Blog
      </h1>
      <p className="mt-4 text-(--color-secondary)">
        Things I learnt and wrote down before I forgot them.
      </p>
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 pt-10 pb-16 md:grid-cols-2">
        {blogs.map((blog) => (
          <CardBlogs
            key={blog.slug}
            src={blog.coverImage}
            title={blog.title}
            description={blog.description}
            slug={blog.slug}
            date={blog.date}
          />
        ))}
      </div>
    </PageFrame>
  );
}
