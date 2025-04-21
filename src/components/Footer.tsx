import cn from "@/utils/cn";
import Link from "next/link";
import React from "react";

const FOOTER_ITEMS = [{ name: "Support", href: "https://t.me/beyondproxys" }];

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <ul className={cn(className, "flex items-center gap-5")}>
      {FOOTER_ITEMS.map((item) => (
        <li
          key={item.name}
          className="text-sm font-medium text-textLightGrey cursor-pointer"
        >
          <Link href={item.href} target="_blank">
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};
export default Footer;
