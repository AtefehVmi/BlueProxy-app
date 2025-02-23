import cn from "@/utils/cn";
import React from "react";

interface TableProps {
  className?: string;
}

const Table: React.FC<TableProps> = ({ className }) => {
  return <div className={cn(className)}></div>;
};
export default Table;
