import React from "react";

type SkeletonTableProps = {
  rows?: number;
  columns?: number;
  className?: string;
};

const SkeletonTable: React.FC<SkeletonTableProps> = ({ rows = 6, columns = 4, className }) => {
  const rowItems = Array.from({ length: rows });
  const colItems = Array.from({ length: columns });

  return (
    <div className={"overflow-x-auto rounded-lg " + (className ?? "")}>
      <table className="w-full border-collapse shadow-sm">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            {colItems.map((_, cIdx) => (
              <th key={cIdx} className="p-3 text-left">
                <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rowItems.map((_, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50 dark:bg-gray-950"}>
              {colItems.map((_, cIdx) => (
                <td key={cIdx} className="p-3">
                  <div className="h-4 w-full max-w-[220px] bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonTable;