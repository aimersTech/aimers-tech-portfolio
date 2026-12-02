import Image from "next/image";
import { Calendar, Glasses } from "lucide-react";
import { Blogs } from "@/constants/blogList";
import Link from "next/link";


const page = () => {
  return (
    <section className="bg-white text-slate-900 py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Insights & Articles
          </span>
          <h2 className="text-slate-900 text-4xl md:text-5xl font-bold tracking-tight">
            Our <span className="text-blue-600">Blogs</span>
          </h2>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {Blogs.map((blog) => (
            <Link href={`/blogs/${blog.id}`} key={blog.id} className="w-full max-w-[430px]">
              <div
                className="bg-white border border-slate-200 w-full h-[380px] flex flex-col justify-between rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[19px] font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {blog.description}
                    </p>
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center gap-6 text-slate-500 text-xs font-medium">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" />
                      {blog.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Glasses size={14} className="text-blue-600" />
                      {blog.readTime}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default page;
