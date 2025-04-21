"use client";

import TextXs from "../Typography/TextXs";
import Loader from "../Loader";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUser } from "@/services/Api";
import BalanceIcon from "public/icons/balance-icon.svg";
import Lines from "public/icons/lines.svg";

const Balance = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });
  return (
    <div className="bg-grey2 dark:bg-dark rounded-lg p-2.5 gap-1.5 flex items-center">
      <div className="flex gap-1.5 items-center">
        <BalanceIcon />
        <TextXs className="text-textLightGrey">Balance</TextXs>
      </div>
      <Lines />
      <TextXs>${isLoading ? <Loader /> : data?.user.balance}</TextXs>
    </div>
  );
};
export default Balance;
