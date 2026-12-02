import Image from "next/image";
import logo from "../../assets/logo.png";
import {
  footerData,
  footerSocialIcons,
} from "@/constants/footerData";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-900">
      <div className="container mx-auto px-6 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
        <div className="flex justify-between flex-wrap gap-8">
          {/* first section with logo  */}
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex justify-center xs:justify-start items-center gap-3">
              <Image
                src={logo}
                alt="aimers-tech-logo"
                className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-slate-200 bg-white"
              />
              <h2 className="text-blue-700 font-bold font-dmsans text-lg md:text-xl">
                Aimers Tech Global
              </h2>
            </div>
            <p className="text-slate-600 font-dmsans text-sm leading-relaxed">
              Innovating Tomorrow, Today. We transform ideas into powerful
              digital solutions.
            </p>
            <div className="flex items-center gap-2">
              <MapPin className="text-blue-600 w-4 h-4 shrink-0" />
              <p className="text-slate-600 font-dmsans text-sm">
                Khagan Bazar, Ashulia, Savar, Dhaka
              </p>
            </div>
          </div>

          {/* company */}
          <div className="flex flex-col gap-3 md:gap-4 mt-3">
            <div className="w-fit">
              <h2 className="text-slate-900 font-bold font-dmsans text-base md:text-lg">
                {footerData.company.heading}
              </h2>
              <hr className="mt-1 border-blue-600 w-8 border-t-2" />
            </div>
            {footerData.company.options.map((optn: string, idx: number) => (
              <p key={idx} className="text-slate-600 hover:text-blue-600 transition-colors text-sm">
                {optn}
              </p>
            ))}
          </div>

          {/* services */}
          <div className="flex flex-col gap-3 md:gap-4 mt-3">
            <div className="w-fit">
              <h2 className="text-slate-900 font-bold font-dmsans text-base md:text-lg">
                {footerData.services.heading}
              </h2>
              <hr className="mt-1 border-blue-600 w-8 border-t-2" />
            </div>
            {footerData.services.options.map((optn: string, idx: number) => (
              <p key={idx} className="text-slate-600 hover:text-blue-600 transition-colors text-sm">
                {optn}
              </p>
            ))}
          </div>

          {/* support */}
          <div className="flex flex-col gap-3 md:gap-4 mt-3">
            <div className="w-fit">
              <h2 className="text-slate-900 font-bold font-dmsans text-base md:text-lg">
                {footerData.support.heading}
              </h2>
              <hr className="mt-1 border-blue-600 w-8 border-t-2" />
            </div>
            {footerData.support.options.map((optn: string, idx: number) => (
              <p key={idx} className="text-slate-600 hover:text-blue-600 transition-colors text-sm">
                {optn}
              </p>
            ))}
          </div>
        </div>

        {/* Socials and Copyrights */}
        <div className="relative flex flex-col gap-4 md:gap-0 md:flex-row w-full items-center justify-between pt-6 border-t border-slate-200">
          {/* Left side - icons */}
          <div className="flex gap-4 md:gap-5 items-center">
            {footerSocialIcons.map(({ href, target, rel, icon: Icon }, idx) => (
              <a key={idx} href={href} target={target} rel={rel} className="text-slate-500 hover:text-blue-600 transition-colors">
                <Icon className="h-5 w-5 cursor-pointer" />
              </a>
            ))}
          </div>

          {/* Center - copyright */}
          <p className="md:absolute md:top-6 left-1/2 md:-translate-x-1/2 text-slate-500 text-sm">
            © {new Date().getFullYear()} Aimers Tech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
