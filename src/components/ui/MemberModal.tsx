"use client";

import React from "react";
import Image from "next/image";
import { IAimers } from "@/constants/aimersDetails";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

interface ModalProps {
  member: IAimers | null;
  onClose: () => void;
}

const MemberModal: React.FC<ModalProps> = ({ member, onClose }) => {
  if (!member) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 shadow-2xl rounded-3xl w-full max-w-lg sm:max-w-2xl md:max-w-4xl overflow-hidden"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <div
          className="text-slate-900 p-6 sm:p-10 md:p-12 relative flex flex-col md:flex-row gap-8"
        >
          {/* Left side - Image */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="relative w-full h-56 sm:h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <Image
                src={"/useravatar.png"}
                alt={member.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right side - Details */}
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            <div>
              {/* Tag */}
              {member.tag && (
                <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                  {member.tag}
                </span>
              )}

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {member.name}
              </h2>
              <p className="text-blue-700 font-medium text-sm sm:text-base mt-1">
                {member.expertise}
              </p>

              {/* Location + Date */}
              <div className="flex flex-col gap-2 mt-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  <span>{member.location}</span>
                </div>
                {member.joined && (
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" />
                    <span>Joined {member.joined}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              {member.description && (
                <p className="text-slate-600 mt-4 leading-relaxed text-sm">
                  {member.description}
                </p>
              )}
            </div>

            {member.site && (
              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href={member.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
                >
                  Go to my site <ArrowRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberModal;
