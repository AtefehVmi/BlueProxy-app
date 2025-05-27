"use client";

import Heading from "@/components/Heading";
import Loader from "@/components/Loader";
import TextXs from "@/components/Typography/TextXs";
import { QUERY_KEYS } from "@/constants/keys";
import { getProducts, getUser } from "@/services/Api";
import cn from "@/utils/cn";
import { formatLastLoginDate } from "@/utils/formatDate";
import { useQuery } from "@tanstack/react-query";
import React from "react";

interface DashboardHeadingProps {
  title?: string;
  showRemainGb?: boolean;
  showLastLogin?: boolean;
  type?: "isp" | "datacenter";
  className?: string;
}

const DashboardHeading: React.FC<DashboardHeadingProps> = ({
  title,
  showRemainGb,
  showLastLogin,
  className,
}) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { data: packages, isLoading: packagesLoading } = useQuery({
    queryKey: QUERY_KEYS.PACKAGES,
    queryFn: () => getProducts(),
  });

  const formattedLastLogin = isLoading ? (
    <Loader />
  ) : data?.user?.last_login_at ? (
    formatLastLoginDate(data.user.last_login_at)
  ) : data?.user?.created_at ? (
    formatLastLoginDate(data?.user.created_at)
  ) : (
    ""
  );

  return (
    <div
      className={cn(
        "flex flex-col 1420:flex-row items-start justify-between",
        className
      )}
    >
      <div className="mb-5 1420:mb-0">
        <div className="flex flex-wrap gap-2 items-center text-sm whitespace-nowrap">
          {!title ? (
            <h1>Welcome back, {isLoading ? <Loader /> : data?.user?.email}</h1>
          ) : (
            <h1>{title}</h1>
          )}

          {showRemainGb && (
            <div
              className={cn(
                "flex items-center border rounded-2xl border-borderGrey4 gap-1 px-2.5 py-1",
                "dark:bg-dark dark:border-dark-200"
              )}
            >
              <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
              <TextXs>
                {packagesLoading ? (
                  <Loader />
                ) : (
                  packages?.premium_residential?.available_gb
                )}{" "}
                GB Remaining
              </TextXs>
            </div>
          )}
        </div>
        {showLastLogin && (
          <TextXs className="text-textLightGrey mt-2">
            Last logged in on {formattedLastLogin}
          </TextXs>
        )}
      </div>
      <Heading />
    </div>
  );
};
export default DashboardHeading;
