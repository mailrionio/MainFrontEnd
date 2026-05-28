import React from "react";

type SkeletonPageProps = {
  count?: number;
  className?: string;
};

const SkeletonPage: React.FC<SkeletonPageProps> = ({ count = 8, className }) => {
  const items = Array.from({ length: count });

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6 animate-pulse">
      {Array.from({ length: 4 }).map((_, i) => (
        <li
          key={i}
          className="w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4 shadow-sm"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-600">
            {/* Button grid placeholder */}
            <div className="absolute inset-x-0 top-1/2 mx-auto grid w-full lg:w-[70%] grid-cols-2 gap-x-8 gap-y-3 transform -translate-y-1/2 p-4">
              <div className="h-8 rounded-full bg-gray-300 dark:bg-gray-500"></div>
              <div className="h-8 rounded-full bg-gray-300 dark:bg-gray-500"></div>
              <div className="h-8 rounded-full bg-gray-300 dark:bg-gray-500"></div>
              <div className="h-8 rounded-full bg-gray-300 dark:bg-gray-500"></div>
            </div>
          </div>

          {/* Title */}
          <div className="mt-4 h-4 w-3/4 bg-gray-200 dark:bg-gray-600 rounded"></div>

          {/* Date */}
          <div className="mt-2 h-3 w-1/3 bg-gray-200 dark:bg-gray-600 rounded"></div>
        </li>
      ))}
    </ul>
  );
};

export default SkeletonPage;
