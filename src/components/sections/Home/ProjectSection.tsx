import { Button } from "@/components/ui/button";
import { projectsData } from "@/lib/projects-data";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const ProjectSection = () => {
  return (
    <section className="bg-white text-slate-900 py-20 md:py-24 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Selected Work
          </span>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Our <span className="text-blue-600">Projects</span>
          </h2>
          <p className="text-slate-600 text-base lg:text-lg max-w-2xl mx-auto">
            Explore our portfolio of innovative solutions and successful
            implementations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {projectsData
            ?.slice(0, 3) // only show first 3
            .map((project) => (
              <div
                key={project.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 group flex flex-col"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden bg-slate-100">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={500}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link href={`/projects/${project.id}`}>
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        View Project
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-slate-600 mb-5">
            Want to see more of <span className="text-blue-600 font-semibold">our work</span>?
          </p>
          <Link href="/projects">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold cursor-pointer">
              View All Projects →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
