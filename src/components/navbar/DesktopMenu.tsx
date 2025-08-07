import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Navbar1Props } from "@/types/Types";


const DesktopMenu = ({ menu }: { menu: Navbar1Props["menu"] }) => (
  <div className="flex-1 flex justify-center">
    <NavigationMenu>
      <NavigationMenuList>
        {menu?.map((item) => (
          <NavigationMenuItem key={item.title}>
            <NavigationMenuLink
              href={item.url}
              className="bg-background hover:bg-muted hover:text-accent-foreground group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors"
            >
              {item.title}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  </div>
);

export { DesktopMenu };