import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import ProxyIcon from "public/icons/proxy-icon-big.svg";
import Lines from "public/icons/lines-inputs.svg";
import Button from "@/components/Button";
import React from "react";

interface PurchaseHistoryProps {
  gb: number;
  date: string;
  hour: string;
  price: number;
}

const PurchaseHistoryCard = ({
  purchaseItems,
}: {
  purchaseItems?: PurchaseHistoryProps[];
}) => {
  return (
    <Card className="p-3 flex flex-col justify-between w-full">
      <div>
        <TextXs className="pb-4 border-b border-dashed border-grey7">
          Purchase History
        </TextXs>
        <div className="mt-4 flex flex-col gap-5 h-[350px] overflow-auto">
          {purchaseItems ? (
            purchaseItems.map((item, index) => (
              <div
                key={index}
                className={cn("flex items-start justify-between")}
              >
                <div className="flex gap-2">
                  <p className="rounded-lg bg-grey2 hover:bg-gray-200 p-2.5 cursor-pointer">
                    <ProxyIcon />
                  </p>
                  <div>
                    <TextXs>{item.gb}GB</TextXs>
                    <TextSm className="flex gap-2 text-textLightGrey">
                      <span>{item.date}</span> <Lines />{" "}
                      <span>{item.hour}</span>
                    </TextSm>
                  </div>
                </div>
                <TextXs>${item.price}/GB</TextXs>
              </div>
            ))
          ) : (
            <TextSm className="text-textLightGrey">No Purchase to show</TextSm>
          )}
        </div>
      </div>
      <Button variant="primaryBig" className="w-full">
        Export Data
      </Button>
    </Card>
  );
};
export default PurchaseHistoryCard;
