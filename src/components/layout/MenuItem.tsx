"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type MenuItemProps = {
  href?: string;
  children: React.ReactNode;
  isIcon?: boolean;
  isMobile?: boolean;
  isLink?: boolean;
  isHovered?: boolean;
  setIsHovered?: React.Dispatch<React.SetStateAction<boolean>>;
};

const MenuItem = ({
  href,
  children,
  isIcon = false,
  isMobile = false,
  isLink = true,
  isHovered,
  setIsHovered,
}: MenuItemProps): React.ReactElement<MenuItemProps> => {
  const pathName = usePathname();

  const getActiveClass = (pathName: string, href: string, isLink: boolean) => {
    if (isLink) {
      if (href === "/") {
        if (pathName === "/") {
          return "text-blue-600";
        } else {
          return "";
        }
      } else if (pathName.includes(href)) {
        return "text-blue-600";
      } else {
        return "";
      }
    } else {
      if (pathName.includes(children!.toString()?.toLowerCase())) {
        return "text-blue-600";
      } else {
        return "";
      }
    }
  };

  return (
    <>
      {isLink ? (
        <Link
          href={href || "#"}
          className={`group ${getActiveClass(
            pathName,
            href || "/",
            isLink
          )} hover:bg-transparent ${isMobile ? "px-5" : "px-3 min-[1400px]:px-5"
            } py-2.5 text-slate-700 hover:text-blue-600 text-[15px] leading-[130%] font-semibold flex justify-center items-center gap-1.5 transition-colors duration-200`}
        >
          <span>{children}</span>
          {isIcon &&
            (isHovered ? (
              <span className="text-[18px] leading-[130%] font-bold">-</span>
            ) : (
              <span className="text-[18px] leading-[130%] font-bold">+</span>
            ))}
        </Link>
      ) : (
        <div
          onMouseOver={() => setIsHovered && setIsHovered(true)}
          className={`hover:bg-transparent ${getActiveClass(
            pathName,
            href || "/",
            isLink
          )} ${isMobile ? "px-6" : "px-3 min-[1400px]:px-5"} ${isHovered && "!text-blue-600"
            } py-2.5 text-slate-700 hover:text-blue-600 text-[15px] leading-[130%] font-semibold flex justify-center items-center gap-1.5 transition-colors duration-200 cursor-pointer`}
        >
          <span>{children}</span>
          <span className="w-[16px] h-[23px] flex justify-center items-center">
            {isIcon &&
              (isHovered ? (
                <span className="text-[18px] leading-[130%] font-bold">-</span>
              ) : (
                <span className="text-[18px] leading-[130%] font-bold">+</span>
              ))}
          </span>
        </div>
      )}
    </>
  );
};

export default MenuItem;
