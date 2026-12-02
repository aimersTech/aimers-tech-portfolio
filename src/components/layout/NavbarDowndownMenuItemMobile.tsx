
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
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

const NavbarDowndownMenuItemMobile = ({
  dropdownMenuName,
  className,
  dropdownMenuLink,
  isLastItem = false,
  setIsOpen,
  secondaryClassName,
}: TNavbarDropdownMainMenuProps & {
  setIsOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  secondaryClassName?: string;
  isOverview?: boolean;
}) => {
  const targetUrl = dropdownMenuLink || "/services";
  const isExternal = targetUrl.startsWith("http");

  return (
    <div>
      <Link
        onClick={() => setIsOpen && setIsOpen(false)}
        href={targetUrl}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <div
          className={`group hover:bg-blue-50 flex justify-start sm:justify-center items-center gap-[17px] cursor-pointer transition-colors duration-200 ${className}`}
        >
          <div
            className={`mx-5 py-4 w-full flex justify-start sm:justify-center items-center gap-[17px] ${!isLastItem && "border-b border-slate-100"
              }`}
          >
            <Button
              variant="ghost"
              className={`!text-[15px] text-slate-700 group-hover:text-blue-700 transition-colors duration-200 ${secondaryClassName}`}
            >
              {dropdownMenuName}
            </Button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default NavbarDowndownMenuItemMobile;
