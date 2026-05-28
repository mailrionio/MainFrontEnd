const SkeletonCampaignStats = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 list-none animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 flex flex-col justify-between"
        >
          <div>
            {/* Header Placeholder */}
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-gray-200 dark:bg-gray-700 rounded-lg w-11 h-11"></div>
              <div className="h-4 bg-gray-100 dark:bg-gray-700/50 rounded w-16"></div>
            </div>

            {/* Title Placeholder (matching min-h-14) */}
            <div className="mb-4 min-h-14">
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            </div>

            {/* Meta Rows (Dates) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
              </div>
            </div>
          </div>

          {/* Footer Divider & Button */}
          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700/50 flex justify-end">
            <div className="h-9 w-28 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCampaignStats;
