import { cn } from "cn";
import Image from "next/image";
import type { PropsWithChildren } from "react";
import { NavigationMenuItem } from "@/components/ui/navigation-menu";

interface NavItemProps extends PropsWithChildren {
  src?: string;
  title?: string;
  className?: string;
}

function NavItem({ src, children, title, className, ...props }: NavItemProps) {
  return (
    <NavigationMenuItem
      title={title}
      className={cn(
        "min-w-full py-4 pl-5 pr-10 cursor-pointer transition-all rounded-r-3xl duration-200 ease-in hover:bg-(--main-gray)/50 hover:text-black hover:[--main-gray-dark:black]",
        className,
      )}
      {...props}
    >
      {src && <Image src={src} alt="NavIcon" />}
      {children}
    </NavigationMenuItem>
  );
}

export default NavItem;
