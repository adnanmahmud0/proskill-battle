/* eslint-disable @next/next/no-img-element */
import { Navbar1Props } from "@/types/Types";


const Logo = ({ logo }: { logo: Navbar1Props["logo"] }) => (
  <a href={logo?.url} className="flex items-center gap-2">
    <img
      src={logo?.src}
      className="max-h-8 dark:invert"
      alt={logo?.alt}
      role="img"
    />
    <span className="text-lg font-semibold tracking-tighter">
      {logo?.title}
    </span>
  </a>
);

export { Logo };