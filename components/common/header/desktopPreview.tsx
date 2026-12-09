import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { MenuItem } from ".";
import {
  Calculator,
  LayoutGrid,
  Thermometer,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type DesktopPreviewProps = {
  menuItems: MenuItem[];
  toolsMenuItems: MenuItem[];
};

const toolMeta: Record<string, { icon: LucideIcon; description: string }> = {
  "/tools": { icon: LayoutGrid, description: "Browse all utilities" },
  "/tools/calculator": { icon: Calculator, description: "Quick arithmetic" },
  "/tools/temperature-unit-conversion": {
    icon: Thermometer,
    description: "Convert °C, °F and K",
  },
};

const linkClass =
  "inline-flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white focus-visible:outline-none";

export default function DesktopPreview({
  menuItems,
  toolsMenuItems,
}: DesktopPreviewProps) {
  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList className="gap-1">
        {menuItems.map((menuItem) => (
          <NavigationMenuItem key={menuItem.href}>
            <NavigationMenuLink asChild className={linkClass}>
              <Link href={menuItem.href}>{menuItem.text}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <NavigationMenuTrigger className="rounded-full bg-transparent text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white">
            Tools
          </NavigationMenuTrigger>
          <NavigationMenuContent className="p-0">
            <div className="w-72 rounded-xl border border-white/10 bg-[#0b1026] p-2 text-white shadow-2xl">
              <p className="flex items-center gap-2 px-3 pt-2 pb-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Wrench className="h-3.5 w-3.5" aria-hidden />
                Tools
              </p>
              <ul className="space-y-1">
                {toolsMenuItems.map((toolsMenuItem) => {
                  const meta = toolMeta[toolsMenuItem.href];
                  const Icon = meta?.icon ?? Wrench;
                  return (
                    <li key={toolsMenuItem.href}>
                      <NavigationMenuLink
                        asChild
                        className="p-0 hover:bg-transparent focus:bg-transparent data-[active=true]:bg-transparent"
                      >
                        <Link
                          href={toolsMenuItem.href}
                          className="group flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-purple-600 to-pink-600 text-white ring-1 ring-white/25 shadow-sm">
                            <Icon
                              className="h-[18px] w-[18px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                              strokeWidth={2.4}
                              aria-hidden
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-white">
                              {toolsMenuItem.text}
                            </span>
                            <span className="block text-xs text-slate-400">
                              {meta?.description ?? "Open tool"}
                            </span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
