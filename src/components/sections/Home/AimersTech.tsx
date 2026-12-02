import React from 'react';

const AimersTechSection = () => {
  return (
    <section className="bg-white text-slate-900 py-20 md:py-28 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-5 flex flex-col">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-widest text-blue-700 mx-auto lg:mx-0">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-center lg:text-left text-slate-900">
              Why <span className="text-blue-600">Aimers Tech Global</span>?
            </h2>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl text-center lg:text-left">
              Aimers Tech Global is a forward-thinking software company
              delivering innovative digital solutions tailored to modern
              business needs. We specialize in modern UI/UX Design, custom
              Software Development, Web and Mobile Applications and
              cutting-edge tech services that drive growth. With a global
              vision and a passion for excellence, we aim to empower
              businesses through technology.
            </p>
          </div>

          {/* Right Content - Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">

            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl shadow-xs p-6 lg:p-8 flex flex-col justify-center items-center text-center w-full h-36 relative lg:-top-6 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-1">5+</div>
              <div className="text-slate-700 font-medium text-base lg:text-lg">Projects</div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl shadow-xs p-6 lg:p-8 flex flex-col justify-center items-center text-center w-full h-36 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="text-slate-800 font-semibold text-base lg:text-lg leading-snug">
                Personal open-<br />source work
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl shadow-xs p-6 lg:p-8 flex flex-col justify-center items-center text-center w-full h-36 relative lg:-top-6 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="text-slate-800 font-semibold text-base lg:text-lg leading-snug">
                Internal tools/<br />mockups
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl shadow-xs p-6 lg:p-8 flex flex-col justify-center items-center text-center w-full h-36 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="text-slate-800 font-semibold text-base lg:text-lg">
                Modern Technology Stack
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default AimersTechSection;