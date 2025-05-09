"use client";

import React, { useEffect, useState } from "react";
import NoDataImage from "public/no-data.svg";
import DarkNoDataImage from "public/no-data-dark.svg";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import cn from "@/utils/cn";
import { useTheme } from "next-themes";

interface ChartData {
  timestamp: string;
  bytes: number;
}

interface AreaChartProps {
  data?: ChartData[];
  isLoading?: boolean;
  span: "day" | "week" | "month";
}

const AreaCharts: React.FC<AreaChartProps> = ({
  data = [],
  isLoading,
  span,
}) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const currentTheme = resolvedTheme || theme;

  const CustomTooltip = (props: any) => {
    const { active, payload } = props;
    if (active && payload && payload.length) {
      const data = payload[0].payload;

      return (
        <div className="rounded-md bg-white/80 dark:bg-dark-200 dark:border-border-dark-200 border border-[#E2E2E2] px-3 py-2 text-sm">
          <p className="text-foreground">
            Usage: {(+data.bytes).toFixed(2)} MB
          </p>
          <p>Requests: {data.total_requests.toLocaleString()}</p>
          <p className="text-sm text-[#B1B1B1]">
            {span === "day"
              ? `${new Date(data.timestamp).toLocaleDateString()}, ${new Date(
                  data.timestamp
                ).toLocaleString("en-US", {
                  hour: "numeric",
                  hour12: true,
                })}`
              : new Date(data.timestamp).toLocaleDateString()}
          </p>
        </div>
      );
    }
  };
  const formatXAxis = (value: string) => {
    if (span === "day") {
      return new Date(value).toLocaleString("en-US", {
        hour: "numeric",
        hour12: true,
      });
    } else if (span === "week" || span === "month") {
      const date = new Date(value);
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${month}/${day}`;
    }
    return value;
  };

  const formattedData = data.map((item) => ({
    ...item,
    bytes: item.bytes / 1024 ** 2,
    timestamp: item.timestamp,
  }));

  if (isLoading)
    return (
      <div
        className={cn(
          "text-textLightGrey font-medium text-base text-center",
          "flex flex-col items-center justify-center py-5 lg:py-10"
        )}
      >
        Loading...
      </div>
    );

  if (formattedData.length === 0)
    return (
      <div
        className={cn(
          "text-textLightGrey font-medium text-base text-center",
          "flex flex-col items-center justify-center py-5 lg:py-10"
        )}
      >
        {mounted ? (
          currentTheme === "dark" ? (
            <DarkNoDataImage className="scale-75" />
          ) : (
            <NoDataImage className="scale-75" />
          )
        ) : null}
        No data to show
      </div>
    );

  return (
    <ResponsiveContainer height={284} width="100%">
      <AreaChart
        data={formattedData}
        margin={{ top: 30, right: 24, left: -15, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A72F4" stopOpacity={1} />
            <stop offset="100%" stopColor="#1A72F4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          tick={{
            fill: "#B1B1B1",
            fontSize: 12,
            fontWeight: 500,
            textAnchor: "start",
          }}
          dataKey="timestamp"
          tickFormatter={formatXAxis}
        />
        <YAxis
          tick={{
            fill: "#B1B1B1",
            fontSize: 12,
            fontWeight: 500,
          }}
          width={65}
          tickFormatter={(value) =>
            value >= 1000 ? `${(value / 1000).toFixed(1)} GB` : `${value} MB`
          }
        />
        <Tooltip content={<CustomTooltip span={span} />} />

        <Area
          type="monotone"
          dataKey="bytes"
          stroke="#1A72F4"
          strokeWidth={2}
          fill="url(#colorUv)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaCharts;
