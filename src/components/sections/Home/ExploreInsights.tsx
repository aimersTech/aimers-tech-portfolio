import React from "react";
import Image from "next/image";
import { ArrowRight, Glasses } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Featured, Articles } from "@/constants/exploreInsights";

const ExploreInsights = () => {
  return (
    <section className="bg-white text-slate-900 py-20 md:py-24 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            From Our Blog
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Explore <span className="text-blue-600">Insights</span> For
            Acceleration
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Featured Article */}
          <div className="lg:col-span-2 flex flex-col bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="mb-6 rounded-xl overflow-hidden bg-slate-100">
              <Image
                src={Featured.image}
                alt={Featured.title}
                width={800}
                height={400}
                className="object-cover w-full"
              />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">{Featured.title}</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">{Featured.description}</p>

            {/* Meta Info */}
            <div className="flex items-center text-sm text-slate-500 mb-6">
              <span>{Featured.date}</span>
              <span className="flex items-center ml-4">
                <Glasses size={14} className="mr-1.5 text-blue-600" /> {Featured.readTime}
              </span>
            </div>

            <div className="flex items-center mb-6">
              <Image
                src={Featured.author.avatar}
                alt={Featured.author.name}
                width={40}
                height={40}
                className="rounded-full mr-3 border border-slate-200"
              />
              <div>
                <p className="font-semibold text-slate-900">{Featured.author.name}</p>
                <p className="text-sm text-slate-500">{Featured.author.role}</p>
              </div>
            </div>

            {/* Button */}
            <Link href="/blogs">
              <button className="inline-flex self-start px-5 py-2.5 rounded-lg border border-blue-600 text-blue-700 font-semibold items-center gap-2 hover:bg-blue-600 hover:text-white transition cursor-pointer">
                Read More <ArrowRight size={16} />
              </button>
            </Link>
          </div>

          {/* Right Column Articles */}
          <div className="flex flex-col gap-8">
            {Articles.map((article, idx) => (
              <div
                key={idx}
                className="flex flex-col border border-slate-200 rounded-2xl p-6 bg-white shadow-xs hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className="mb-4 rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={400}
                    height={200}
                    className="object-cover w-full"
                  />
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">{article.title}</h4>
                <p className="text-slate-600 text-sm mb-3 leading-relaxed">
                  {article.description}
                </p>

                {/* Meta */}
                <div className="flex items-center text-xs text-slate-500 mb-4">
                  <span>{article.date}</span>
                  <span className="flex items-center ml-4">
                    <Glasses size={14} className="mr-1.5 text-blue-600" /> {article.readTime}
                  </span>
                </div>

                <div className="flex items-center mb-4">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    width={36}
                    height={36}
                    className="rounded-full mr-3 border border-slate-200"
                  />
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{article.author.name}</p>
                    <p className="text-xs text-slate-500">
                      {article.author.role}
                    </p>
                  </div>
                </div>

                {/* Button */}
                <Link href="/blogs">
                  <button className="self-start px-4 py-2 rounded-lg border border-blue-600 text-blue-700 text-sm font-semibold flex items-center gap-2 hover:bg-blue-600 hover:text-white transition cursor-pointer">
                    Read More <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/blogs">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold cursor-pointer">
              View All Blogs <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreInsights;