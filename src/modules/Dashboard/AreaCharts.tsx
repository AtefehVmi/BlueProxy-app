"use client";

import React from "react";
import NoDataImage from "public/no-data.svg";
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

interface ChartData {
  timestamp: string;
  out: number;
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
  const formatToWeekday = (timestamp: string) =>
    new Date(timestamp).toLocaleDateString("en-US", { weekday: "short" });

  const formatXAxis = (value: string) => {
    console.log(value);

    if (span === "day") {
      return new Date(value).toLocaleTimeString();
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
    out: item.out / 1024 ** 2,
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
        <NoDataImage />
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
        />
        <Tooltip
          content={({ payload, label }) => {
            if (payload && payload.length > 0) {
              return (
                <div
                  className="bg-white border border-gray-200 rounded-md p-1 text-left"
                  style={{
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
                  }}
                >
                  <div className="text-foreground text-sm font-semibold">
                    {payload[0].value}MB
                  </div>
                  <div className="text-gray-400 text-sm">{label}</div>
                </div>
              );
            }
            return null;
          }}
        />

        <Area
          type="monotone"
          dataKey="out"
          stroke="#1A72F4"
          strokeWidth={2}
          fill="url(#colorUv)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaCharts;
