import Link from "next/link";

const FOOTER_ITEMS = [
  { name: "Support", href: "" },
  { name: "Documentation", href: "" },
  { name: "API Status", href: "" },
];

const Footer = () => {
  return (
    <ul className="flex items-center gap-5">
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
