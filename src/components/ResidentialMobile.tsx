"use client";

import React from "react";
import NoDataImage from "public/no-data.svg";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import DarkNoDataImage from "public/no-data-dark.svg";
import { useTheme } from "next-themes";

interface TableProps<T extends object> {
  data: T[];
  columns: ColumnDef<T, any>[];
  isLoading?: boolean;
  noDataMessage?: React.ReactNode;
  className?: string;
}

const ResidentialMobile = <T extends object>({
  data,
  columns,
  isLoading,
  noDataMessage,
}: TableProps<T>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  const { theme } = useTheme();

  return (
    <div className="lg:hidden flex flex-col gap-4 mt-4">
      {isLoading ? (
        <div className="text-center text-grey3 font-medium">Loading...</div>
      ) : table.getRowModel().rows.length > 0 ? (
        table.getRowModel().rows.map((row) => {
          const cells = row.getVisibleCells();
          const actionCell = cells.find((cell) => cell.column.id === "action");
          const otherCells = cells.filter(
            (cell) => cell.column.id !== "action"
          );
          console.log(otherCells);

          return (
            <div
              key={row.id}
              className="dark:border-dark-300 p-4 border-b border-grey2 last:border-b-0 rounded-lg flex flex-col gap-4"
            >
              <div className="flex gap-9">
                <div className="bg-grey5 dark:bg-dark-200 p-3 flex flex-col gap-2 w-1/2 rounded-md">
                  {otherCells.map((cell) => (
                    <div key={cell.id} className="flex flex-col">
                      <span className="text-xs font-medium text-grey3">
                        {flexRender(
                          cell.column.columnDef.header,
                          cell.getContext() as any
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col justify-between gap-2 w-1/2 pl-4 p-3">
                  {otherCells.map((cell) => (
                    <span
                      key={cell.id}
                      className="text-sm text-black dark:text-white break-words"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {actionCell && (
                <div className="flex justify-end">
                  {flexRender(
                    actionCell.column.columnDef.cell,
                    actionCell.getContext()
                  )}
                </div>
              )}
            </div>
          );
        })
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 py-10">
          {theme === "dark" ? <DarkNoDataImage /> : <NoDataImage />}
          <span className="text-[#34343F] dark:text-white/70 font-medium">
            No data to show
          </span>
          {noDataMessage}
        </div>
      )}
    </div>
  );
};
export default ResidentialMobile;
