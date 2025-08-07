import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

import { Logo } from "./Logo";
import { Navbar1Props } from "@/types/Types";
import { AuthButtons } from "./AuthButton";


const MobileMenu = ({
  logo,
  menu,
  auth,
}: {
  logo: Navbar1Props["logo"];
  menu: Navbar1Props["menu"];
  auth: Navbar1Props["auth"];
}) => (
  <div className="block lg:hidden">
    <div className="flex items-center justify-between">
      <Logo logo={logo} />
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Open menu">
            <Menu className="size-4" />
          </Button>
        </SheetTrigger>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              <Logo logo={logo} />
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 p-4">
            {/* Menu Items */}
            <div className="flex flex-col gap-3">
              {menu?.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  className="text-sm font-medium hover:bg-muted p-2 rounded-md"
                >
                  {item.title}
                </a>
              ))}
            </div>
            {/* Auth Buttons */}
            <AuthButtons auth={auth} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  </div>
);

export { MobileMenu };