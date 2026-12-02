import React from "react";
import { OurValue } from "@/constants/ourValue";
import { Lightbulb, Eye, Shield, Brain, Leaf, Heart } from "lucide-react";

const OurValues = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-14">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
          What Drives Us
        </span>
        <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Our <span className="text-blue-600">Values</span>
        </h2>
        <p className="text-slate-600 text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
          At Aimers Tech Global, our values guide everything we do—from design
          to development. They reflect who we are, how we work, and what
          we stand for. With a strong focus on innovation, empathy,
          collaboration, and reliability, we strive to create impactful
          solutions that truly matter.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 pb-12">
        {OurValue.map((value, index) => {
          const icons = [
            <Lightbulb key={index} className="w-7 h-7 text-amber-500" />,
            <Eye key={index} className="w-7 h-7 text-purple-600" />,
            <Shield key={index} className="w-7 h-7 text-emerald-600" />,
            <Brain key={index} className="w-7 h-7 text-blue-600" />,
            <Leaf key={index} className="w-7 h-7 text-teal-600" />,
            <Heart key={index} className="w-7 h-7 text-rose-500" />,
          ];
          return (
            <div
              key={index}
              className="p-8 rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="flex flex-col items-start">
                <div className="mb-4 p-3 rounded-xl bg-slate-50 border border-slate-100">{icons[index]}</div>
                <h3 className="text-slate-900 text-xl font-semibold mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">{value.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OurValues;
