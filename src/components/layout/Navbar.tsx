"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";

import logo from "../../../public/logo.png";
import NavCrossIcon from "@/styles/Svgs/NavCrossIcon";
import MenuItem from "./MenuItem";
import ServicesDropdown from "./ServicesDropdown";
import AboutUsDropdown from "./AboutUsDropdown";
import ChannelsDropdown from "./ChannelsDropdown";
import MobileNavMenu from "./MobileNavMenu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
  }, [isOpen]);

  // Close dropdown when clicking outside navbar
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Hover handling with delay (to prevent flicker)
  const handleMouseEnter = (menu: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    if (!openMenu) setOpenMenu(menu);
  };

  const handleMouseLeave = (menu: string) => {
    if (openMenu !== menu) {
      hoverTimeout.current = setTimeout(() => {
        setOpenMenu(null);
      }, 150);
    }
  };

  const handleMenuClick = (menu: string) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header className="sticky top-0 z-[999] bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <nav
        ref={navRef}
        className="relative z-[100] container mx-auto px-4 sm:px-6 lg:px-8 py-3 xl:py-0 flex justify-between items-center"
      >
        {/* Logo */}
        <Link href="/" className="lg:py-[5px] md:py-1">
          <div className="flex justify-center items-center gap-2">
            <Image
              src={logo}
              alt="Aimers Tech Global Logo"
              priority
              className="w-[46px] h-[34px] sm:w-[54px] sm:h-[40px] object-contain"
            />

            <h1 className="text-slate-900 font-dmsans font-bold text-[20px] sm:text-md md:text-lg lg:text-[22px] tracking-tight">
              Aimers Tech
            </h1>
          </div>

        </Link>

        {/* Desktop Menu */}
        <ul className="hidden xl:flex justify-end items-center gap-2.5">
          <li className="py-[30px]">
            <MenuItem href="/">Home</MenuItem>
          </li>

          {/* Services */}
          <li
            onMouseEnter={() => handleMouseEnter("services")}
            onMouseLeave={() => handleMouseLeave("services")}
            onClick={() => handleMenuClick("services")}
            className="py-[30px]"
          >
            <MenuItem isLink={false} isIcon isHovered={openMenu === "services"}>
              Services
            </MenuItem>
            <ServicesDropdown
              isHovered={openMenu === "services"}
              setHovered={() => setOpenMenu("services")}
            />
          </li>

          {/* Channels */}
          <li
            onMouseEnter={() => handleMouseEnter("channels")}
            onMouseLeave={() => handleMouseLeave("channels")}
            onClick={() => handleMenuClick("channels")}
            className="py-[30px]"
          >
            <MenuItem isLink={false} isIcon isHovered={openMenu === "channels"}>
              Channels
            </MenuItem>
            <ChannelsDropdown
              isHovered={openMenu === "channels"}
              setHovered={() => setOpenMenu("channels")}
            />
          </li>

          {/* About Us */}
          <li
            onMouseEnter={() => handleMouseEnter("about")}
            onMouseLeave={() => handleMouseLeave("about")}
            onClick={() => handleMenuClick("about")}
            className="py-[30px]"
          >
            <MenuItem isLink={false} isIcon isHovered={openMenu === "about"}>
              About Us
            </MenuItem>
            <AboutUsDropdown
              isHovered={openMenu === "about"}
              setHovered={() => setOpenMenu("about")}
            />
          </li>

          <li className="py-[30px]">
            <MenuItem href="/blogs">Insights</MenuItem>
          </li>

          <li className="py-[22px]">
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-blue-600 text-nowrap text-white hover:bg-blue-700 text-sm leading-[130%] font-semibold rounded-full shadow-xs transition-colors"
            >
              Get in touch
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className={`xl:hidden ${isOpen ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-800 border border-slate-200"
            } w-[38px] h-[38px] rounded-full flex justify-center items-center transition-colors`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <div>
              <NavCrossIcon />
            </div>
          ) : (
            <div className="space-y-[5px]">
              <div className="w-[16.66px] h-[2px] bg-slate-800 rounded-full"></div>
              <div className="w-[16.66px] h-[2px] bg-slate-800 rounded-full"></div>
              <div className="w-[16.66px] h-[2px] bg-slate-800 rounded-full"></div>
            </div>
          )}
        </button>

        {/* Mobile Menu */}
        <MobileNavMenu isOpen={isOpen} setIsOpen={setIsOpen} />
      </nav>
    </header>
  );
};

export default Navbar;
