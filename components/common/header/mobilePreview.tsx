import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItem } from ".";
type MobilePreviewProps = { menuItems: MenuItem[]; toolsMenuItems: MenuItem[] };
export default function MobilePreview({
  menuItems,
  toolsMenuItems,
}: MobilePreviewProps) {
  return (
    <div className="flex md:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="rounded-full border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Menu />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-48 border-white/10 bg-[#0b1026] text-slate-200"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {menuItems.map((menuItem) => (
            <DropdownMenuItem
              key={menuItem.href}
              asChild
              className="focus:bg-white/10 focus:text-white"
            >
              <Link href={menuItem.href}>{menuItem.text}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="focus:bg-white/10 focus:text-white">
              Tools
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="border-white/10 bg-[#0b1026] text-slate-200">
                {toolsMenuItems.map((toolsMenuItem) => (
                  <DropdownMenuItem
                    key={toolsMenuItem.href}
                    asChild
                    className="focus:bg-white/10 focus:text-white"
                  >
                    <Link href={toolsMenuItem.href}>{toolsMenuItem.text}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
