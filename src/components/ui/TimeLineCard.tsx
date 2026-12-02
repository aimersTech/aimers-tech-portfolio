import React from "react";

import { ClipboardList, Palette, TestTube, Headphones } from "lucide-react";
import { TimelineCardProps } from "@/lib/types";

const getIcon = (step: number) => {
    const iconProps = { size: 22, className: "text-blue-700" };

    switch (step) {
        case 1: return <ClipboardList {...iconProps} />;
        case 2: return <Palette {...iconProps} />;
        case 3: return <TestTube {...iconProps} />;
        case 4: return <Headphones {...iconProps} />;
        default: return <ClipboardList {...iconProps} />;
    }
};

const TimelineCard: React.FC<TimelineCardProps> = ({ process, isEven }) => {
    return (
        <div className={`relative flex items-center mb-16 lg:mb-20 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
            <div className="absolute left-4 lg:left-1/2 lg:transform lg:-translate-x-1/2 z-10">
                <div className="w-4 h-4 bg-blue-600 rounded-full ring-4 ring-blue-50"></div>
            </div>

            <div className={`ml-24 lg:ml-0 lg:w-5/12 ${isEven ? 'lg:mr-auto lg:pr-16' : 'lg:ml-auto lg:pl-16'}`}>
                <div className="rounded-2xl p-8 bg-white border border-slate-200 hover:border-blue-200 hover:shadow-md shadow-xs transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center">
                    {getIcon(process.step)}
                    </div>
                    <div>
                    <p className="text-blue-700 text-sm font-semibold">
                        Step {process.step}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900">
                        {process.title}
                    </h3>
                    </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 mb-6 text-base leading-relaxed">
                    {process.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {process.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                        <span className="text-slate-700 text-sm font-medium">
                        {option}
                        </span>
                    </div>
                    ))}
                </div>
                </div>
            </div>

            <div className={`hidden lg:block absolute top-8 w-16 h-0.5 bg-gradient-to-r ${isEven ? 'from-sky-500 to-transparent left-1/2' : 'from-transparent to-sky-500 right-1/2'}`}></div>
        </div>
    );
};

export default TimelineCard;