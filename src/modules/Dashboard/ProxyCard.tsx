import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import InfoIcon from "public/icons/info-icon.svg";
import BookmarkImage from "public/bookmark.png";
import cn from "@/utils/cn";
import React from "react";
import Link from "next/link";
import Image from "next/image";

interface ProxyCardProps {
  title: string;
  desc: string;
  usecases: string[];
  Icon: React.ElementType;
  href: string;
  className?: string;
  bookmark?: boolean;
}

const ProxyCard: React.FC<ProxyCardProps> = ({
  title,
  desc,
  usecases,
  Icon,
  href,
  className,
  bookmark,
}) => {
  return (
    <div
      className={cn(
        "relative shadow-card-shadow rounded-10 border border-borderGrey py-3.5 px-3",
        className
      )}
    >
      {bookmark && (
        <Image
          src={BookmarkImage}
          alt="bookmark"
          className="absolute top-0 right-5"
          quality={100}
        />
      )}
      <div className="flex gap-3 items-center">
        <span
          className={cn(
            "rounded-md h-6 w-6 bg-darkBlue2 shadow-proxy-icon",
            "flex items-center justify-center"
          )}
        >
          {Icon && <Icon />}
        </span>
        <p className="text-sm leading-4 font-medium">{title}</p>
      </div>
      <TextXs className="mt-3.5 text-textLightGrey">{desc}</TextXs>
      <div className="h-px w-3/4 mt-3.5 bg-[#C0C0C01A]"></div>

      <div className="mt-2.5">
        <p className="text-sm leading-4 font-medium text-textLightGrey">
          Use Cases
        </p>
        <div className="flex justify-between">
          <div className="mt-2 flex gap-2">
            {usecases.map((item) => (
              <TextXs key={item} className={cn("rounded-lg p-3 bg-grey2")}>
                {item}
              </TextXs>
            ))}
          </div>

          <div className="flex items-center gap-3.5">
            <Link href={href}>
              <Button variant="primaryBig">View Pricing</Button>
            </Link>
            <div className="p-2.5 rounded-lg bg-grey2 hover:bg-gray-200 cursor-pointer">
              <InfoIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProxyCard;
