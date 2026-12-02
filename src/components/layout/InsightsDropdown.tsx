

import React, { useState } from "react";
import NavbarDropdownMainMenu from "./NavbarDropdownMainMenu";
import NavbarDowndownMenuItem from "./NavbarDowndownMenuItem";


const InsightsDropdown = ({
  isHovered,
  setHovered,
}: {
  isHovered: boolean;
  setHovered: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [solutionIndex, setSolutionIndex] = useState(0);

  return (
    <div
      className={`xl:block rounded-2xl overflow-hidden ${
        isHovered ? "py-10 border border-slate-200 shadow-xl" : "py-0 border-0"
      } px-10 bg-white absolute top-[72px] left-0 w-full ${
        isHovered ? "h-[380px]" : "h-0"
      } transition-all duration-300 ease-in-out`}
    >
      <div className="relative z-[100] flex justify-between items-center gap-24">
        <div className="flex-[3.93] max-w-[392.75px] space-y-10">
          <NavbarDropdownMainMenu
            menuTitle="Insights"
            menuDescription="Here at Aimers, we’re all about a solution. Our connective approach to Insights across different disciplines makes sure you have the perfect team for your project."
            menuLink="/Blogs"
            setIsHovered={setHovered}
          />
        </div>

        <div className="flex-[9.73] max-w-[972.73px] flex justify-between items-center gap-[96.17px]">
          <div className="w-full flex-[5.02] max-w-[502px]">
            <NavbarDowndownMenuItem
              isHovered={isHovered}
              setIsHovered={setHovered}
              dropdownMenuIndex={solutionIndex}
              setDropdownMenuIndex={setSolutionIndex}
              dropdownMenuName="Ideation"
              index={0}
              activeBgColor="bg-bg-light-blue"
              activeTextColor="text-text-dark-blue"
              dropdownMenuLink="/solutions/"
            />

            <NavbarDowndownMenuItem
              isHovered={isHovered}
              setIsHovered={setHovered}
              dropdownMenuIndex={solutionIndex}
              setDropdownMenuIndex={setSolutionIndex}
              dropdownMenuName="Design & UX"
              index={1}
              activeBgColor="bg-bg-light-blue"
              activeTextColor="text-text-dark-blue"
              dropdownMenuLink="/solutions/"
            />

            <NavbarDowndownMenuItem
              isHovered={isHovered}
              setIsHovered={setHovered}
              dropdownMenuIndex={solutionIndex}
              setDropdownMenuIndex={setSolutionIndex}
              dropdownMenuName="Development"
              index={2}
              activeBgColor="bg-bg-light-blue"
              activeTextColor="text-text-dark-blue"
              dropdownMenuLink="/solutions/"
            />

            <NavbarDowndownMenuItem
              isHovered={isHovered}
              setIsHovered={setHovered}
              dropdownMenuIndex={solutionIndex}
              setDropdownMenuIndex={setSolutionIndex}
              dropdownMenuName="Cloud Solution"
              index={3}
              activeBgColor="bg-bg-light-blue"
              activeTextColor="text-text-dark-blue"
              dropdownMenuLink="/solutions/"
              isLastItem={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsDropdown;
