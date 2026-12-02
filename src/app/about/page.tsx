import KnowTheAimers from '@/components/sections/AboutUs/KnowTheAimers/KnowTheAimers';
import OurValues from '@/components/sections/AboutUs/OurValues/OurValues';
import TechGlobal from '@/components/sections/AboutUs/TechGlobal/TechGlobal';
import TechStory from '@/components/sections/AboutUs/TechStory/TechStory';
import WantToJoinUs from '@/components/sections/AboutUs/WantToJoinUs/WantToJoinUs';

function page() {
  return (
    <div className='bg-white text-slate-900 min-h-screen w-full font-dmsans'>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <TechGlobal />
        <TechStory />
        <OurValues />
        <KnowTheAimers />
        <WantToJoinUs />
      </div>
    </div>
  );
}

export default page;