import Button from "@/components/Button";
import TextXs from "@/components/Typography/TextXs";
import InfoIcon from "public/icons/info-icon.svg";
import BookmarkImage from "public/bookmark.png";
import cn from "@/utils/cn";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import TextSm from "@/components/Typography/TextSm";
import Card from "@/components/Card";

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
    <Card className={cn("relative rounded-10", className)}>
      {bookmark && (
        <Image
          src={BookmarkImage}
          alt="bookmark"
          className="absolute top-0 right-5"
          quality={100}
          unoptimized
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
        <TextSm>{title}</TextSm>
      </div>
      <TextXs className="mt-3.5 text-textLightGrey">{desc}</TextXs>
      <div className="h-px w-3/4 mt-3.5 bg-[#C0C0C01A]"></div>

      <div className="mt-2.5">
        <TextSm className="text-textLightGrey">Use Cases</TextSm>
        <div className="flex flex-col md:flex-row md:justify-between items-baseline">
          <div className="mt-2 flex flex-wrap gap-2 !text-xs 1700:text-sm">
            {usecases.map((item) => (
              <TextXs
                responsive
                key={item}
                className={cn("rounded-lg p-3 bg-grey2 dark:bg-dark-200")}
              >
                {item}
              </TextXs>
            ))}
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-1 lg:gap-3.5 w-full md:w-fit justify-end">
            <Link href={href}>
              <Button variant="primaryBig" className="whitespace-nowrap">
                View Pricing
              </Button>
            </Link>
            <div
              className={cn(
                "p-2.5 rounded-lg bg-grey2 dark:bg-dark-200 dark:shadow-info-button",
                "hover:bg-gray-200 dark:hover:bg-dark-200/70 cursor-pointer"
              )}
            >
              <InfoIcon />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
export default ProxyCard;
