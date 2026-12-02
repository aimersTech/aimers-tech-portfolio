import React from "react";

const TechStackSection = () => {
  const techCategories = [
    {
      title: "Design",
      technologies: [
        { name: "Figma", color: "bg-cyan-400" },
        { name: "Adobe XD", color: "bg-green-400" },
        { name: "Adobe Photoshop", color: "bg-pink-400" },
        { name: "Sketch", color: "bg-purple-400" },
      ],
    },
    {
      title: "Frontend",
      technologies: [
        { name: "React", color: "bg-yellow-400" },
        { name: "Next.js", color: "bg-purple-400" },
        { name: "TypeScript", color: "bg-green-400" },
        { name: "Tailwind CSS", color: "bg-cyan-400" },
      ],
    },
    {
      title: "Backend",
      technologies: [
        { name: "Node.js", color: "bg-green-400" },
        { name: "Django", color: "bg-cyan-400" },
        { name: "GoLang", color: "bg-orange-400" },
        { name: "Python", color: "bg-yellow-400" },
      ],
    },
    {
      title: "Databases",
      technologies: [
        { name: "PostgreSQL", color: "bg-yellow-400" },
        { name: "MongoDB", color: "bg-cyan-400" },
        { name: "Redis", color: "bg-pink-400" },
        { name: "Supabase", color: "bg-green-400" },
      ],
    },
    {
      title: "AI & ML",
      technologies: [
        { name: "TensorFlow", color: "bg-green-400" },
        { name: "PyTorch", color: "bg-pink-400" },
        { name: "OpenAI", color: "bg-cyan-400" },
        { name: "Hugging Face", color: "bg-yellow-400" },
      ],
    },
    {
      title: "Cloud & DevOps",
      technologies: [
        { name: "Firebase", color: "bg-cyan-400" },
        { name: "AWS", color: "bg-yellow-400" },
        { name: "Docker", color: "bg-green-400" },
        { name: "Vercel", color: "bg-pink-400" },
      ],
    },
  ];

  return (
    <section className="bg-slate-50 text-slate-900 py-20 md:py-24 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Tools & Frameworks
          </span>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
            <span className="text-blue-600">Technology</span> Stack
          </h2>
          <p className="text-slate-600 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            We leverage cutting-edge technologies to build robust, scalable, and
            innovative solutions.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {techCategories.map((category, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-2xl p-8 bg-white shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-6 text-slate-900">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="flex items-center justify-between border border-slate-200 bg-slate-50/60 rounded-full px-4 py-2 hover:border-blue-300 hover:bg-blue-50/40 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${tech.color} flex-shrink-0`}
                      />
                      <span className="text-slate-700 font-medium text-sm">
                        {tech.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-slate-900">
            Always <span className="text-blue-600">Learning</span>, Always{" "}
            <span className="text-blue-600">Growing</span>
          </h3>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Our tech stack is constantly evolving. We stay up-to-date with the
            latest technologies and best practices to ensure we deliver the most
            effective solutions for your projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
