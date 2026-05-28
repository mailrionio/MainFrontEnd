const SkeletonCampaign = ({ count = 4 }: { count?: number }) => {
  return (
    <ul className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-4 w-full list-none animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <li
          key={idx}
          className="w-full border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden bg-white dark:bg-gray-800 transition"
        >
          {/* Thumbnail placeholder */}
          <div className="relative aspect-video w-full bg-gray-200 dark:bg-gray-700" />

          {/* Text placeholders */}
          <div className="p-3">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default SkeletonCampaign;
