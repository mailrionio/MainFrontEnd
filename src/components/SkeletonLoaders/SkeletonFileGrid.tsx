const SkeletonFileGrid = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-x-hidden animate-pulse">
      {/* Repeat 8 times for a full grid feel */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="relative rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 h-52 w-full"
        >
          <div className="flex flex-col h-full">
            {/* Header Skeleton */}
            <div className="flex justify-between items-center p-3 border-b border-gray-200 dark:border-gray-700">
              {/* Checkbox */}
              <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>

              {/* File Icon + Name */}
              <div className="flex items-center flex-1 mx-2 space-x-2">
                <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded-full w-32"></div>
              </div>

              {/* More Button */}
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            </div>

            {/* Preview Area Skeleton */}
            <div className="flex-1 p-4 flex items-center justify-center bg-gray-50 dark:bg-gray-700">
              <div className="w-20 h-20 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
            </div>

            {/* Footer Skeleton */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700">
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-36"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonFileGrid;