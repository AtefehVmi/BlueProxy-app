import cn from "@/utils/cn";
import Link from "next/link";
import React from "react";

const FOOTER_ITEMS = [
  { name: "Support", href: "" },
  { name: "Documentation", href: "" },
  { name: "API Status", href: "" },
];

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <ul className={cn(className, "flex items-center gap-5")}>
      {FOOTER_ITEMS.map((item) => (
        <li
          key={item.name}
          className="text-xs font-medium text-textLightGrey cursor-pointer"
        >
          <Link href={item.href}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
};
export default Footer;
