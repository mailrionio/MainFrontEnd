import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { DOTS, usePagination } from "./usePagination";
import React from "react";

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className = "",
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  const lastPage = paginationRange[paginationRange.length - 1];

  return (
    <ul
      className={`max-w-7xl mx-auto flex items-center justify-center gap-1 p-2 border border-gray-300 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-800 ${className}`}
    >
      {/* Previous Button */}
      <li
        className={`
          flex items-center justify-center gap-1 px-3 py-2 rounded-xl min-w-[72px] text-sm font-medium transition-all duration-200 cursor-pointer
          ${
            currentPage === 1
              ? "text-gray-400 dark:text-gray-500 bg-transparent cursor-not-allowed"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary"
          }
        `}
        onClick={currentPage === 1 ? undefined : onPrevious}
      >
        <BsArrowLeft className="w-4 h-4" />
        <span>Prev</span>
      </li>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === DOTS) {
            return (
              <li
                key={`dots-${index}`}
                className="px-3 py-2 text-sm text-gray-400 dark:text-gray-500 cursor-default select-none"
              >
                &#8230;
              </li>
            );
          }

          return (
            <li
              key={pageNumber}
              className={`
                flex items-center justify-center px-3 py-2 rounded-xl min-w-[32px] text-sm font-medium transition-all duration-200 cursor-pointer
                ${
                  pageNumber === currentPage
                    ? "bg-primary text-white shadow-md"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }
              `}
              onClick={() => onPageChange(pageNumber as number)}
            >
              {pageNumber}
            </li>
          );
        })}
      </div>

      {/* Next Button */}
      <li
        className={`
          flex items-center justify-center gap-1 px-3 py-2 rounded-xl min-w-[72px] text-sm font-medium transition-all duration-200 cursor-pointer
          ${
            currentPage === lastPage
              ? "text-gray-400 dark:text-gray-500 bg-transparent cursor-not-allowed"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary"
          }
        `}
        onClick={currentPage === lastPage ? undefined : onNext}
      >
        <span>Next</span>
        <BsArrowRight className="w-4 h-4" />
      </li>
    </ul>
  );
};

export default Pagination;
