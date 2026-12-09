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
import { MoreVertical } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItem } from ".";
type MobilePreviewProps = { menuItems: MenuItem[]; toolsMenuItems: MenuItem[] };
export default function MobilePreview({
  menuItems,
  toolsMenuItems,
}: MobilePreviewProps) {
  return (
    <div className="md:hidden flex">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">
            <MoreVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-40 bg-blue-200 text-black"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {menuItems.map((menuItem, index) => (
            <DropdownMenuItem
              key={index}
              asChild
              className="hover:bg-red-200 hover:text-purple-800 "
            >
              <Link href={menuItem.href}>{menuItem.text}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Tools</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="bg-cyan-300 dark:bg-blue-900 text-black dark:text-white">
                {toolsMenuItems.map((toolsMenuItem) => (
                  <DropdownMenuItem key={toolsMenuItem.href} asChild>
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
