"use client";

import TextSm from "@/components/Typography/TextSm";
import cn from "@/utils/cn";
import NoDataImage from "public/no-data.svg";
import React, { useEffect, useState } from "react";
import {
  Pie,
  Cell,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Tooltip,
} from "recharts";
import DarkNoDataImage from "public/no-data-dark.svg";
import { useTheme } from "next-themes";

const COLORS = ["#1290FF", "#A1D3FF", "#FFB412"];

interface PieChartProps {
  data?: {
    [name: string]: string;
  };
}

const PieChart: React.FC<PieChartProps> = ({ data = {} }) => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  const entries = Object.entries(data).map(([name, value]) => ({
    name,
    value: parseFloat(value),
  }));

  const total = entries.reduce((sum, curr) => sum + curr.value, 0);

  if (total <= 0)
    return (
      <div
        className={cn(
          "text-textLightGrey font-medium text-base text-center flex flex-col items-center justify-center",
          "py-5",
          mounted ? (currentTheme === "dark" ? "lg:py-10" : "lg:py-10") : null
        )}
      >
        {mounted ? (
          currentTheme === "dark" ? (
            <DarkNoDataImage className="scale-75" />
          ) : (
            <NoDataImage className="scale-75" />
          )
        ) : null}
        <p className="-mt-2">No data to show</p>
      </div>
    );
  else
    return (
      <div className="flex flex-row-reverse justify-between">
        <div className="flex flex-col gap-4 px-5 xl:px-10 py-5 1700:px-20">
          {entries.map((item, index) => {
            const percentage = ((item.value / total) * 100).toFixed(0);
            const color = COLORS[index % COLORS.length];

            return (
              <div
                key={item.name}
                className="flex flex-col gap-1.5 items-start"
              >
                <p className="text-sm font-medium leading-5 capitalize">
                  {item.name}
                </p>
                <div className="flex gap-1 items-center">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: color }}
                  ></span>
                  <TextSm>${item.value.toFixed(2)}</TextSm>
                  <span className="rounded-full h-0.5 w-0.5 bg-grey4"></span>
                  <TextSm className="text-grey3">{percentage}%</TextSm>
                </div>
              </div>
            );
          })}
        </div>

        <ResponsiveContainer height={275} width={275}>
          <RechartsPieChart>
            <Pie
              data={entries}
              cx="50%"
              cy="40%"
              innerRadius={70}
              outerRadius={105}
              dataKey="value"
              paddingAngle={0}
              stroke="none"
            >
              {entries.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(_, name) => [name]}
              itemStyle={{
                color: "#000000",
                fontSize: "12px",
                fontWeight: "normal",
              }}
              contentStyle={{
                backgroundColor: "#FFFFFFCC",
                borderRadius: "3px",
                border: "1px solid #A1D3FF8C",
                paddingRight: "12px",
                paddingLeft: "12px",
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
    );
};

export default PieChart;
