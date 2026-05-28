export const SkeletonSubdomain = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-6 shadow-sm animate-pulse"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-5 border-b border-gray-100 dark:border-gray-600 pb-4">
            <div className="h-5 w-32 bg-gray-200 dark:bg-gray-600 rounded"></div>
            <div className="h-6 w-16 bg-green-200 dark:bg-green-900/50 rounded-full"></div>
          </div>

          {/* Details */}
          <div className="mb-6 space-y-3">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-600 py-2">
              <div className="h-4 w-12 bg-gray-200 dark:bg-gray-600 rounded"></div>
              <div className="h-4 w-40 bg-gray-200 dark:bg-gray-600 rounded"></div>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-600 py-2">
              <div className="h-4 w-12 bg-gray-200 dark:bg-gray-600 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 dark:bg-gray-600 rounded"></div>
            </div>
            <div className="flex justify-between items-center py-2">
              <div className="h-4 w-12 bg-gray-200 dark:bg-gray-600 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 dark:bg-gray-600 rounded"></div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <div className="h-8 w-20 bg-gray-200 dark:bg-gray-600 rounded"></div>
            <div className="h-8 w-20 bg-gray-200 dark:bg-gray-600 rounded"></div>
            <div className="h-8 w-20 bg-gray-200 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonSubdomain
