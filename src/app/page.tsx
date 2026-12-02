import dynamic from "next/dynamic";
import HomeBanner from "@/components/Banners/Banner";
import WhatWeDoSection from "@/components/sections/Home/WhatWeDo";
import AboutUsSection from "@/components/sections/Home/About";
import AimersTech from "@/components/sections/Home/AimersTech";
import TechStackSection from "@/components/sections/Home/TechStackSection";
import ProjectSection from "@/components/sections/Home/ProjectSection";
import ExploreInsights from "@/components/sections/Home/ExploreInsights";

const OurProcessSection = dynamic(() => import("@/components/sections/Home/OurProcessSection"));
const MeetTheFaces = dynamic(() => import("@/components/sections/Home/MeetTheFaces"));
const ContactForm = dynamic(() => import("@/components/forms/ContactForm"));

export default function Home() {
  return (
    <div>
      <HomeBanner />
      <OurProcessSection />
      <WhatWeDoSection />
      <AboutUsSection />
      <AimersTech />
      <TechStackSection />
      <ProjectSection />
      <MeetTheFaces />
      <ExploreInsights />
      <ContactForm />
    </div>
  );
}
