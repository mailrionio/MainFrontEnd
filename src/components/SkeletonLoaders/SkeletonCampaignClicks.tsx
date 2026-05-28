const SkeletonCampaignClicks = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800"
        >
          {/* Header Placeholder */}
          <div className="mb-6">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>
            <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
          </div>

          {/* Stats Grid Placeholder */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {Array.from({ length: 4 }).map((_, sIdx) => (
              <div key={sIdx} className="h-20 bg-gray-100 dark:bg-gray-700/50 rounded-lg p-3">
                <div className="h-2.5 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-3"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-500 rounded w-1/2"></div>
              </div>
            ))}
          </div>

          {/* List Placeholder */}
          <div className="border-t pt-5 border-gray-200 dark:border-gray-700">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, lIdx) => (
                <div key={lIdx} className="h-14 bg-gray-100 dark:bg-gray-700/50 rounded p-3">
                  <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/3 mb-2"></div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCampaignClicks;
