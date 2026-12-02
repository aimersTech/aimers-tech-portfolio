
import Link from "next/link";
import React from "react";
import ButtonText from "../shared/ButtonText";
export type TNavbarDropdownMainMenuProps = {
    isHovered: boolean;
    setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
    dropdownMenuIndex: number;
    setDropdownMenuIndex: React.Dispatch<React.SetStateAction<number>>;

    dropdownMenuName: string;
    index: number;
    activeBgColor: string;
    activeTextColor: string;
    className?: string;
    dropdownMenuLink?: string;
    isLastItem?: boolean;
}

const NavbarDowndownMenuItem = ({
  isHovered,
  setIsHovered,
  dropdownMenuIndex,
  setDropdownMenuIndex,
  dropdownMenuName,
  index,
  activeBgColor,
  activeTextColor,
  className,
  dropdownMenuLink,
  isLastItem = false,
}: TNavbarDropdownMainMenuProps ) => {
  void activeBgColor;
  void activeTextColor;
  const targetUrl = dropdownMenuLink || "/solutions";
  const isExternal = targetUrl.startsWith("http");

  return (
    <div>
      <Link
        href={targetUrl}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={() => isHovered && setIsHovered(false)}
      >
        <div
          onMouseOver={() => setDropdownMenuIndex(index)}
          className={`group px-5 py-4 rounded-xl ${
            index === dropdownMenuIndex ? "bg-blue-50" : "hover:bg-slate-50"
          } ${
            !isLastItem && "border-b border-slate-100"
          } flex justify-start items-center gap-2.5 cursor-pointer transition-colors duration-200 ${className}`}
        >
          <ButtonText
            className={` ${
              index === dropdownMenuIndex
                ? "text-blue-700"
                : "text-slate-700"
            } transition-colors duration-200 font-medium`}
          >
            {dropdownMenuName}
          </ButtonText>
        </div>
      </Link>
    </div>
  );
};

export default NavbarDowndownMenuItem;
