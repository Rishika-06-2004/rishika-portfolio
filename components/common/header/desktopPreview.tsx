import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { MenuItem } from ".";
type DesktopPreviewProps = {
  menuItems: MenuItem[];
  toolsMenuItems: MenuItem[];
};
export default function DesktopPreview({
  menuItems,
  toolsMenuItems,
}: DesktopPreviewProps) {
  return (
    <NavigationMenu className="text-cyan-700 dark:text-black dark:hover:text-blue-900 hidden md:flex">
      <NavigationMenuList>
        {menuItems.map((menuItem, index) => (
          <NavigationMenuItem key={index}>
            <NavigationMenuLink
              asChild
              className={cn(
                navigationMenuTriggerStyle(),
                "bg-pink-200 dark:bg-blue-300 dark:hover:text-blue-900 ",
              )}
            >
              <Link href={menuItem.href}>{menuItem.text}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <NavigationMenuTrigger
            className="dark:bg-blue-300 dark:text-black
                              text-cyan-800 bg-pink-200 
                              dark:hover:bg-blue-300 dark:hover:text-blue-900"
          >
            Tools
          </NavigationMenuTrigger>
          <NavigationMenuContent className="bg-yellow-600 text-black">
            <ul>
              {toolsMenuItems.map((toolsMenuItem, index) => (
                <li key={index}>
                  <Link href={toolsMenuItem.href}>{toolsMenuItem.text}</Link>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
