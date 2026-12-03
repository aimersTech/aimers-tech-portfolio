"use client";

import { useState } from "react";
import { Aimers, IAimers } from "@/constants/facesBehind";
import AvatarCard from "@/components/ui/AvatarCard";
import MemberModal from "@/components/ui/MemberModal";

const MeetTheFaces = () => {
  const [selectedMember, setSelectedMember] = useState<IAimers | null>(null);

  return (
    <section className="bg-slate-50 text-slate-900 relative py-16 md:py-24 border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            Our Team
          </span>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-snug">
            <span className="text-blue-600">Meet the faces</span> behind <br /> our work
          </h2>
          <p className="text-slate-600 text-base lg:text-lg max-w-3xl leading-relaxed">
            We’re a close-knit team of designers, developers, and innovators who love turning bold ideas into reality.
            From crafting beautiful interfaces to building powerful, scalable systems, we blend creativity and technology
            to deliver solutions that truly make an impact.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Aimers.map((member, index) => (
            <div
              key={index}
              onClick={() => setSelectedMember(member)}
              className="cursor-pointer h-full"
            >
              <AvatarCard index={index} member={member} />
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <MemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
};

export default MeetTheFaces;
