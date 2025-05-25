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
import cn from "@/utils/cn";

interface TableProps<T extends object> {
  data: T[];
  columns: ColumnDef<T, any>[];
  isLoading?: boolean;
  noDataMessage?: React.ReactNode;
  className?: string;
}

const Table = <T extends object>({
  data,
  columns,
  isLoading,
  noDataMessage,
  className,
}: TableProps<T>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  const { theme } = useTheme();

  return (
    <div
      className={cn(
        "mt-5 overflow-auto scrollbar-hide whitespace-nowrap pb-3",
        className
      )}
    >
      <table className="w-full text-left">
        <thead className="bg-grey5 dark:bg-dark-200 hidden lg:table-row-group">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className={cn(
                    "py-2 px-4",
                    header?.column?.columnDef?.meta?.className
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="hidden lg:table-row-group">
          {isLoading ? (
            <tr>
              <td
                colSpan={table.getAllColumns().length}
                className="py-4 px-4 text-center text-grey3 font-medium"
              >
                <span>Loading...</span>
              </td>
            </tr>
          ) : table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row, index) => (
              <React.Fragment key={row.id}>
                {index === 0 && (
                  <tr>
                    <td colSpan={table.getAllColumns().length} className="pt-3">
                      <div className="bg-grey2 dark:bg-border-dark-200 w-full"></div>
                    </td>
                  </tr>
                )}
                <tr>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={cn(
                        "py-1 px-4",
                        cell?.column?.columnDef?.meta?.className
                      )}
                      style={{ minWidth: cell.column.getSize() }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
                {index < table.getRowModel().rows.length - 1 && (
                  <tr>
                    <td
                      colSpan={table.getAllColumns().length}
                      className="px-4 py-3"
                    >
                      <div className="h-0.5 bg-grey2 dark:bg-border-dark-200 w-full"></div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
            <tr>
              <td
                colSpan={table.getAllColumns().length}
                className="py-20 px-4 text-center text-[#34343F] dark:text-white/70 font-medium gap-2"
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  {theme === "dark" ? <DarkNoDataImage /> : <NoDataImage />}
                  No data to show
                  {noDataMessage}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="lg:hidden flex flex-col gap-4 mt-4">
        {isLoading ? (
          <div className="text-center text-grey3 font-medium">Loading...</div>
        ) : table.getRowModel().rows.length > 0 ? (
          table.getRowModel().rows.map((row) => {
            const cells = row.getVisibleCells();
            const actionCell = cells.find(
              (cell) => cell.column.id === "action"
            );
            const otherCells = cells.filter(
              (cell) => cell.column.id !== "action"
            );

            return (
              <div
                key={row.id}
                className="dark:border-dark-300 p-4 border-b border-grey2 last:border-b-0 rounded-lg flex flex-col gap-4"
              >
                <div className="flex gap-9">
                  <div className="bg-grey5 p-3 flex flex-col gap-2 w-1/2 rounded-md">
                    {otherCells.map((cell) => (
                      <span
                        key={cell.id}
                        className="text-sm font-semibold text-grey3"
                      >
                        {typeof cell.column.columnDef.header === "string"
                          ? cell.column.columnDef.header
                          : cell.column.id}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 w-1/2 pl-4">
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
    </div>
  );
};

export default Table;
