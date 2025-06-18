"use client";
import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import PieChart from "./PieChart";
import Card from "@/components/Card";
import { QUERY_KEYS } from "@/constants/keys";
import { getUserOrdersGrouped } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const ProxyDataUtilCard = () => {
  // const { data } = useQuery({
  //   queryKey: QUERY_KEYS.INVOICES,
  //   queryFn: () => getInvoicesData(false),
  //   select: (data) => {
  //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //     const { sneaker, topup, ...filtered } = data;
  //     const isEmpty = Object.values(filtered).every(
  //       (items) => items.length === 0
  //     );

  //     const result = Object.entries(filtered).map(([type, items]) => ({
  //       name: type === "isp" ? "ISP" : type,
  //       value: items.reduce((sum: number, item: any) => sum + item.amount, 0),
  //     }));
  //     return isEmpty ? [] : result;
  //   },
  // });

  const { data: grouped } = useQuery({
    queryKey: QUERY_KEYS.GROUPED_DATA,
    queryFn: () => getUserOrdersGrouped(),
  });
  console.log("grouped", grouped);

  return (
    <Card className="w-full h-[21.06rem]">
      <div className="flex justify-between items-center">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey">Purchase Distribution</TextXs>
        </div>
      </div>

      <div className="h-px w-full bg-lightGrey mt-5"></div>

      <div className="mt-4">
        <PieChart data={grouped ?? []} />
      </div>
    </Card>
  );
};
export default ProxyDataUtilCard;
