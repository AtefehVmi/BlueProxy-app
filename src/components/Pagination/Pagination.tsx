import { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import style from "./pagination.module.css";

import cn from "@/utils/cn";
import Autocomplete from "@/components/Autocomplete"; // Import your Autocomplete component

interface PaginationProps {
  limit: number;
  offset: number;
  totalCount?: number;
}

const Pagination: React.FC<PaginationProps> = ({
  limit,
  offset,
  totalCount,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [currentLimit, setCurrentLimit] = useState<number>(limit);
  const [currentOffset, setCurrentOffset] = useState<number>(offset);
  const [totalPages, setTotalPages] = useState<number>(1);

  useEffect(() => {
    if (totalCount !== undefined && currentLimit) {
      setTotalPages(Math.ceil(totalCount / currentLimit));
    }
  }, [totalCount, currentLimit]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const newLimit = Number(params.get("limit") ?? limit);
    const newOffset = Number(params.get("offset") ?? offset);
    setCurrentLimit(newLimit);
    setCurrentOffset(newOffset);
  }, [limit, offset, searchParams]);

  const handlePageChange = (newOffset: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("offset", newOffset.toString());
    setCurrentOffset(newOffset);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const handleSetLimit = ({ value }: { value: number }) => {
    const params = new URLSearchParams(searchParams);
    params.set("limit", value.toString());
    params.set("offset", "0"); // Reset offset when limit changes
    setCurrentLimit(value);
    setCurrentOffset(0);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const currentPage = Math.floor(currentOffset / currentLimit) + 1;

  return (
    <div className="flex flex-col items-center justify-center lg:flex-row gap-3">
      <div
        className="flex gap-6 items-center justify-center px-3"
        style={{ borderRadius: "3px" }}
      >
        {totalPages ? (
          <span className="flex items-center text-sm mx-2">
            Page {currentPage} of {totalPages || "?"}
          </span>
        ) : (
          ""
        )}

        {/* Pagination Button Logic */}
        <div className="flex gap-2.5 items-center">
          <input
            type="number"
            className={cn(style.select, "px-3 py-2 rounded text-sm w-20")}
            value={currentPage}
            min={1}
            max={totalPages} // Ensures input is within range
            onChange={(e) => {
              const newPage = Math.max(
                Math.min(Number(e.target.value), totalPages),
                1
              );
              handlePageChange((newPage - 1) * currentLimit);
            }}
          />
        </div>
      </div>

      {/* Limit Selector Using Autocomplete */}
      <div className="flex gap-2.5 items-center">
        <Autocomplete
          options={[10, 15, 20, 25, 30, 50, 100].map((size) => ({
            value: size,
            label: `${size}`,
          }))}
          className="w-20"
          value={currentLimit}
          onChange={handleSetLimit}
          searchable={false} // No need to search in this context
        />
      </div>
    </div>
  );
};

export default Pagination;
