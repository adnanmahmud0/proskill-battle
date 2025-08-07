import { Logo } from "./Logo";
import { DesktopMenu } from "./DesktopMenu";

import { MobileMenu } from "./MobileMenu";
import { Navbar1Props } from "@/types/Types";
import { AuthButtons } from "./AuthButton";


export const Navbar = ({
  logo = {
    url: "#",
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/shadcnblockscom-icon.svg",
    alt: "logo",
    title: "Shadcnblocks.com",
  },
  menu = [
    { title: "Home", url: "#" },
    { title: "Pricing", url: "#" },
    { title: "Blog", url: "#" },
  ],
  auth = {
    login: { title: "Login", url: "#" },
    signup: { title: "Sign up", url: "#" },
  },
}: Navbar1Props) => {
  return (
    <section className="py-4">
      <div className="container mx-auto">
        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center">
          <div className="flex items-center gap-6">
            <Logo logo={logo} />
          </div>
          <DesktopMenu menu={menu} />
          <AuthButtons auth={auth} />
        </nav>

        {/* Mobile Menu */}
        <MobileMenu logo={logo} menu={menu} auth={auth} />
      </div>
    </section>
  );
};