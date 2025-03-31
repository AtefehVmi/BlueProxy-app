"use client";
import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import ProxyIcon from "public/icons/proxy-icon-big.svg";
import Lines from "public/icons/lines-inputs.svg";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getInvoicesData } from "@/services/Api";
import { Invoices } from "@/services/models";

const PurchaseHistoryCard = () => {
  const { data: invoices } = useQuery({
    queryKey: [...QUERY_KEYS.INVOICES, "residential"],
    queryFn: () => getInvoicesData(false),
    select: (data: Invoices) => {
      return data?.["residential"] || [];
    },
  });

  return (
    <Card className="p-3 flex flex-col justify-between w-full">
      <div>
        <TextXs className="pb-4 border-b border-dashed border-grey7">
          Purchase History
        </TextXs>
        <div className="mt-4 flex flex-col gap-5 h-[350px] overflow-auto">
          {invoices ? (
            invoices.map((item, index) => (
              <div
                key={index}
                className={cn("flex items-start justify-between")}
              >
                <div className="flex gap-2">
                  <p className="rounded-lg bg-grey2 hover:bg-gray-200 p-2.5 cursor-pointer">
                    <ProxyIcon />
                  </p>
                  <div>
                    <TextXs>{item?.gbs}GB</TextXs>
                    <TextSm className="flex gap-2 text-textLightGrey">
                      <span>{new Date(item.created_at).toDateString()}</span>{" "}
                      <Lines />{" "}
                      <span>
                        {new Date(item.created_at).toTimeString().slice(0, 5)}
                      </span>
                    </TextSm>
                  </div>
                </div>
                <TextXs>${item?.amount / (item?.gbs ?? 1)}/GB</TextXs>
              </div>
            ))
          ) : (
            <TextSm className="text-textLightGrey">No Purchase to show</TextSm>
          )}
        </div>
      </div>
    </Card>
  );
};
export default PurchaseHistoryCard;
