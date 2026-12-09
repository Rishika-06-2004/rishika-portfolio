"use client";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";

import DesktopPreview from "./desktopPreview";
import MobilePreview from "./mobilePreview";

export type MenuItem = { href: string; text: string };
export default function HeaderSection() {
  const { theme, setTheme } = useTheme();
  const menuItems: MenuItem[] = [
    { href: "/", text: "Home" },
    { href: "/#about", text: "About" },
    { href: "/#projects", text: "Projects" },
    { href: "/gallery", text: "Gallery" },
    { href: "/#faq", text: "FAQ" },
    { href: "/#contact", text: "Contact" },
  ];
  const toolsMenuItems: MenuItem[] = [
    { href: "/tools", text: "All Tools" },
    { href: "/tools/calculator", text: "Calculator" },
    {
      href: "/tools/temperature-unit-conversion",
      text: "Temperature Converter",
    },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/85 text-white backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-pink-500 text-sm font-extrabold text-white shadow-lg">
            RB
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            Rishika
            <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              .
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="relative rounded-full border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <DesktopPreview
            menuItems={menuItems}
            toolsMenuItems={toolsMenuItems}
          />
          <MobilePreview
            menuItems={menuItems}
            toolsMenuItems={toolsMenuItems}
          />
        </div>
      </div>
    </header>
  );
}
