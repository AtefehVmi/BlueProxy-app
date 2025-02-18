"use client";

import Heading from "@/components/Heading";
import Loader from "@/components/Loader";
import TextXs from "@/components/Typography/TextXs";
import { QUERY_KEYS } from "@/constants/keys";
import { getUser } from "@/services/Api";
import { formatLastLoginDate } from "@/utils/formatDate";
import { useQuery } from "@tanstack/react-query";

const DashboardHeading = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const formattedLastLogin = isLoading ? (
    <Loader />
  ) : data?.user?.last_login_at ? (
    formatLastLoginDate(data.user.last_login_at)
  ) : (
    ""
  );

  return (
    <div className="flex items-start justify-between">
      <div>
        <div className="flex gap-2 items-center">
          <h1>
            Welcome back, {isLoading ? <Loader /> : data?.user.first_name}
          </h1>
          <div className="flex items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1">
            <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
            <TextXs>
              30.21 <span className="text-grey">/ 204 GB Remaining</span>
            </TextXs>
          </div>
        </div>
        <TextXs className="text-textLightGrey mt-2">
          Last logged in on {formattedLastLogin}
        </TextXs>
      </div>
      <Heading />
    </div>
  );
};
export default DashboardHeading;
