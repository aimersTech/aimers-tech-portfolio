import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ExternalLink, Tag } from "lucide-react";
import { getProjectById, projectsData } from "@/lib/projects-data";
import { Button } from "@/components/ui/button";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetails({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero Section */}
      <section className="py-20 border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                <Tag className="w-3.5 h-3.5 text-blue-700" />
                <span className="text-blue-700 text-xs font-semibold">{project.category}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-slate-900">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
                {project.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold cursor-pointer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-sky-100/60 to-blue-100/60 rounded-3xl blur-2xl"></div>
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={500}
                priority
                className="relative w-full h-96 object-cover rounded-2xl border border-slate-200 shadow-lg bg-slate-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
            Technologies <span className="text-blue-600">Used</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-5 py-2.5 bg-white text-slate-700 font-medium text-sm rounded-full border border-slate-200 shadow-xs hover:border-blue-300 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
