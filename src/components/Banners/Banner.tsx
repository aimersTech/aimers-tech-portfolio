"use client";

import { Code2, Zap, Users } from "lucide-react";
import Link from "next/link";

export default function HomeBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-white text-slate-900 pt-20 pb-24 border-b border-slate-100">
      {/* Subtle light dot grid background */}
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Soft radial ambient accent */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[640px] rounded-full bg-gradient-to-r from-sky-100/80 via-cyan-100/60 to-blue-100/80 blur-3xl" />

      {/* Content */}
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-700 mb-6">
          Innovating Tomorrow, Today
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5 bg-gradient-to-r from-slate-900 via-blue-700 to-sky-500 bg-clip-text text-transparent leading-[1.1]">
          Aimers Tech Global
        </h1>

        {/* Description */}
        <p className="text-slate-600 mb-9 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          We transform ideas into powerful digital solutions. From web
          applications to AI integration, we’re your partners in building the
          future of technology.
        </p>

        {/* Button */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <button className="px-7 py-3.5 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow transition-all cursor-pointer">
              <span className="flex items-center gap-2">
                Get In touch →
              </span>
            </button>
          </Link>
          <Link href="/projects">
            <button className="px-7 py-3.5 font-semibold rounded-lg bg-white text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-xs transition-all cursor-pointer">
              View Projects
            </button>
          </Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="relative container mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8">
        {/* Card 1 */}
        <div className="bg-white border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200 rounded-2xl p-6 md:p-8 shadow-xs text-center">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-xl bg-blue-50 border border-blue-100">
            <Code2 className="text-blue-600 w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Web Development
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Building robust and scalable web platforms. Leveraging modern
            frameworks to ensure performance and flexibility. Crafting
            user-friendly interfaces with responsive design in mind.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200 rounded-2xl p-6 md:p-8 shadow-xs text-center">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-xl bg-sky-50 border border-sky-100">
            <Zap className="text-sky-600 w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            AI Integration
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Applying machine learning to real-world problems. Turning complex
            data into intelligent, actionable solutions. Bridging innovation and
            practicality through smart automation.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-200 rounded-2xl p-6 md:p-8 shadow-xs text-center">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-xl bg-emerald-50 border border-emerald-100">
            <Users className="text-emerald-600 w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            MVP Launch
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Helping startups go from idea to launch. Fueling innovation with
            agile development and bold design. Empowering founders to build
            fast, launch smart, and grow confidently.
          </p>
        </div>
      </div>
    </section>
  );
}
