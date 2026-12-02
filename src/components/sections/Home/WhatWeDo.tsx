import React from "react";
import { WhatWeDo } from "@/constants/whatWeDo";
import {
  Code2,
  BrainCircuit,
  Rocket,
  Smartphone,
  Database,
  Cloud,
} from "lucide-react";

function WhatWeDoSection() {
  return (
    <section className="bg-white w-full font-dmsans py-16 md:py-24 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Our Expertise
          </span>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
            What <span className="text-blue-600">We Do</span>
          </h2>
          <p className="text-slate-600 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            We provide comprehensive technology solutions tailored to your
            business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WhatWeDo.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="flex flex-col items-start space-y-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                  {index === 0 && <Code2 className="w-6 h-6 text-blue-600" />}
                  {index === 1 && (
                    <BrainCircuit className="w-6 h-6 text-sky-600" />
                  )}
                  {index === 2 && <Rocket className="w-6 h-6 text-emerald-600" />}
                  {index === 3 && (
                    <Smartphone className="w-6 h-6 text-amber-600" />
                  )}
                  {index === 4 && (
                    <Database className="w-6 h-6 text-violet-600" />
                  )}
                  {index === 5 && <Cloud className="w-6 h-6 text-sky-600" />}
                </div>

                {/* Title and Description */}
                <h3 className="text-slate-900 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>

                {/* Options */}
                <ul className="list-none space-y-2 pt-2">
                  {item.options.map((option, optionIndex) => (
                    <li
                      key={optionIndex}
                      className="flex items-center text-slate-700 text-sm font-medium"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2.5 shrink-0"></span>
                      {option}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeDoSection;
