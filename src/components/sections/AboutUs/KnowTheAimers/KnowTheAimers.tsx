"use client";

import { useState } from "react";
import { Aimers, IAimers } from "@/constants/aimersDetails";
import AvatarCard from "@/components/ui/AvatarCard";
import MemberModal from "@/components/ui/MemberModal";

const KnowTheAimers = () => {
  const [selectedMember, setSelectedMember] = useState<IAimers | null>(null);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-start mb-12">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
          Leadership & Builders
        </span>
        <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Know the <span className="text-blue-600">Aimers</span>
        </h2>
        <p className="text-slate-600 text-base lg:text-lg max-w-4xl leading-relaxed">
          Aimers Tech Global was founded by a team of passionate
          innovators with a shared vision to blend technology, design, and
          research into impactful solutions. Their leadership, creativity, and
          dedication continue to drive our mission forward every day.
        </p>
      </div>

      {/* Grid of members */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
        {Aimers.map((member, index) => (
          <div key={index} onClick={() => setSelectedMember(member)} className="cursor-pointer">
            <AvatarCard index={index} member={member} />
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      <MemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
};

export default KnowTheAimers;
