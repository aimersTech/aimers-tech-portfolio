import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { blogDetails } from "@/constants/blogDetails";

type BlogPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return blogDetails.map((blog) => ({ id: String(blog.id) }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { id } = await params;
  const blog = blogDetails.find((item) => item.id === Number(id));
  if (!blog) {
    return { title: "Blog Not Found" };
  }
  return {
    title: `${blog.heading1}${blog.heading2}`,
    description: blog.subheading,
  };
}

export default async function BlogDetails({ params }: BlogPageProps) {
  const { id } = await params;
  const blog = blogDetails.find((item) => item.id === Number(id));

  if (!blog) {
    notFound();
  }

  let blogContent = "";
  if (blog.body1) {
    const htmlPath = path.join(process.cwd(), "public", blog.body1.replace(/^\/+/, ""));
    try {
      blogContent = await fs.readFile(htmlPath, "utf8");
    } catch {
      blogContent = "";
    }
  }

  return (
    <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 flex flex-col items-center justify-center gap-6 md:gap-10 font-dmsans text-slate-900 bg-white">
      <h1 className="text-2xl md:text-4xl self-start font-bold tracking-tight">
        <span className="text-blue-600">{blog.heading1}</span>
        <span>{blog.heading2}</span>
      </h1>

      {/* Author section */}
      <div className="flex flex-col md:flex-row self-start md:self-center items-start md:items-center gap-3 md:gap-6 lg:gap-8 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 w-full md:w-auto">
        <div className="flex gap-3 items-center">
          <div className="rounded-xl overflow-hidden border border-slate-200">
            <Image
              src={blog.author.img}
              alt={blog.author.name}
              className="rounded-xl h-[36px] w-[36px] md:h-[50px] md:w-[50px] object-cover"
            />
          </div>
          <div>
            <p className="text-base md:text-lg font-semibold text-slate-900">{blog.author.name}</p>
            <p className="text-xs md:text-sm text-slate-500">{blog.author.role}</p>
          </div>
        </div>

        <div className="h-8 w-[1px] bg-slate-300 hidden md:flex" />

        <div className="flex flex-col items-start">
          <p className="text-xs md:text-sm font-medium text-slate-700">
            {blog.changable.status} {blog.changable.issueDate}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <Image
              src={blog.changable.icon}
              alt="icon"
              className="h-2.5 w-4 md:h-3 md:w-6"
            />
            <p className="text-xs md:text-sm text-slate-500">{blog.changable.timeToRead}</p>
          </div>
        </div>
      </div>

      {/* Banner image */}
      <div className="w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
        <Image src={blog.bannerImg} alt="blog-banner" priority className="w-full h-auto" />
      </div>

      {/* Subheading */}
      <h2 className="text-xl md:text-3xl self-start font-bold text-slate-900">
        {blog.subheading}
      </h2>

      {/* Blog HTML content */}
      <div
        className="prose prose-slate max-w-none w-full text-slate-700 text-sm md:text-base leading-relaxed [&_pre]:bg-slate-900 [&_pre]:text-slate-100 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_h3]:text-slate-900 [&_h3]:font-semibold [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-2 [&_h4]:text-slate-900 [&_h4]:font-semibold [&_h4]:mt-4 [&_h4]:mb-2 [&_p]:mb-4"
        dangerouslySetInnerHTML={{ __html: blogContent }}
      />

      {/* More posts footer */}
      <div className="w-full flex justify-between items-center px-6 py-6 md:px-12 md:py-8 bg-slate-50 border border-slate-200 rounded-2xl">
        <div className="flex flex-col gap-4 md:gap-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <div className="w-fit border-b-2 border-blue-600 pb-1">
              <p className="text-xs sm:text-sm md:text-base font-medium text-slate-500">More Posts From</p>
            </div>
            <p className="font-dmsans font-bold text-slate-900 text-base sm:text-xl md:text-3xl">
              {blog.author.name}
            </p>
          </div>

          <Link
            href="/blogs"
            className="flex gap-1.5 md:gap-2 items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            <span className="text-xs sm:text-sm md:text-base">Go To Blogs</span>
            <ArrowRight className="size-4 md:size-5" />
          </Link>
        </div>

        <div>
          <Image
            src={blog.author.img1}
            className="w-full md:h-40 md:w-72 lg:h-48 lg:w-80 rounded-xl object-cover"
            alt="author-large-image"
          />
        </div>
      </div>
    </div>
  );
}
