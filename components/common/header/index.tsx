"use client";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

import { Sun, Moon } from "lucide-react";

import DesktopPreview from "./desktopPreview";
import MobilePreview from "./mobilePreview";

export type MenuItem = { href: string; text: string };
export default function HeaderSection() {
  const { theme, setTheme } = useTheme();
  const menuItems: MenuItem[] = [
    { href: "/", text: "Home" },
    { href: "/#about", text: "About" },
    { href: "/#projects", text: "Projects" },
    { href: "/#contact", text: "Contact" },
    { href: "/gallery", text: " Gallery" },
  ];
  const toolsMenuItems: MenuItem[] = [
    { href: "/tools/calculator", text: "Calculator" },
    {
      href: "/tools/temperature-unit-conversion",
      text: "Temperature Converter",
    },
  ];
  return (
    <header
      className="flex justify-between 
      items-center px-8 py-4 
      bg-linear-to-r from-pink-600 via-pink-400 to-pink-300 text-white
      dark:bg-linear-to-r dark:from-green-950 dark:via-blue-800 dark:to-green-900 dark:text-yellow-200
      relative"
    >
      {/* NAVBAR */}
      <h2 className="font-bold text-lg">My Page</h2>
      <div className="flex gap-3 items-center">
        <Button
          className="hover:bg-pink-600 bg-pink-200 dark:hover:bg-blue-500 dark:bg-blue-300"
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 text-cyan-500 transition-all dark:scale-0 dark:-rotate-90 hover:text-pink-800" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 text-black transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        <DesktopPreview menuItems={menuItems} toolsMenuItems={toolsMenuItems} />
        <MobilePreview menuItems={menuItems} toolsMenuItems={toolsMenuItems} />
      </div>
    </header>
  );
}
