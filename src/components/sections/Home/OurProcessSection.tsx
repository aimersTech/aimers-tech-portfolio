"use client";

import React from "react";
import { OurProcess } from "@/constants/outProcess";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { WorkflowIcon, StarIcon } from "lucide-react";

function OurProcessSection() {
  return (
    <section className="bg-slate-50 border-b border-slate-100 w-full font-dmsans py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            How We Work
          </span>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Our <span className="text-blue-600">Process</span>
          </h2>
          <p className="text-slate-600 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            A proven methodology that ensures successful project delivery from
            concept to completion.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <VerticalTimeline lineColor="#e2e8f0">
            {OurProcess.map((step, index) => (
              <VerticalTimelineElement
                key={index}
                className="vertical-timeline-element--work"
                iconStyle={{
                  background: "#2563eb",
                  color: "#ffffff",
                  boxShadow: "0 0 0 4px #eff6ff",
                }}
                icon={<WorkflowIcon />}
                contentStyle={{
                  background: "#ffffff",
                  color: "#0f172a",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  boxShadow: "0 1px 3px 0 rgb(15 23 42 / 0.05)",
                }}
                contentArrowStyle={{ borderRight: "7px solid #e2e8f0" }}
                date={`Step ${step.step}`}
                dateClassName="text-slate-500 font-semibold"
              >
                <h3 className="vertical-timeline-element-title text-lg md:text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-slate-600 mt-2 text-sm md:text-base leading-relaxed">
                  {step.description}
                </p>
                <ul className="list-disc list-inside mt-3 text-slate-600 text-sm md:text-base space-y-1">
                  {step.options.map((option, i) => (
                    <li key={i}>{option}</li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}

            {/* End marker */}
            <VerticalTimelineElement
              iconStyle={{
                background: "#059669",
                color: "#ffffff",
                boxShadow: "0 0 0 4px #d1fae5",
              }}
              icon={<StarIcon />}
            />
          </VerticalTimeline>
        </div>
      </div>
    </section>
  );
}

export default OurProcessSection;
