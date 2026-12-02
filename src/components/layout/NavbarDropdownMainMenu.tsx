
import GreenArrowIcon from "@/styles/Svgs/GreenArrowIcon";
import Link from "next/link";
import React from "react";

const NavbarDropdownMainMenu = ({
  menuTitle,
  menuDescription,
  menuLink,
  setIsHovered,
}: {
  menuTitle: string;
  menuDescription: string;
  menuLink: string;
  setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <div>
      <h2 className="text-slate-900 font-bold text-3xl tracking-tight">{menuTitle}</h2>

      <p className="mt-4 text-slate-600 text-base leading-relaxed">
        {menuDescription}
      </p>

      <div
        className="mt-8 group flex justify-start items-center gap-2.5 hover:gap-3 transition-all duration-300 ease-in-out"
      >
        <div className="w-[20px] group-hover:w-[24px] transition-all duration-300 ease-in-out">
          <GreenArrowIcon className="fill-blue-600 group-hover:fill-blue-700" />
        </div>
        <Link
          onClick={() => setIsHovered(false)}
          href={menuLink}
          className="text-blue-600 group-hover:text-blue-700 transition-colors duration-200 text-base font-semibold"
        >
           Overview
        </Link>
      </div>
    </div>
  );
};

export default NavbarDropdownMainMenu;
