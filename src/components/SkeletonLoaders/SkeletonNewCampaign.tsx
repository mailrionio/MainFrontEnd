const SkeletonNewCampaign = () => {
  return (
    <div className="w-full px-4 py-4 animate-pulse">
      {/* ===== Header Section ===== */}
      <div className="h-7 w-1/3 bg-gray-300 dark:bg-gray-700 rounded mb-4" />

      {/* ===== Toolbar Buttons ===== */}
      <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
        <div className="flex items-center space-x-2">
          <div className="h-5 w-5 bg-gray-300 dark:bg-gray-700 rounded-full" />
          <div className="h-5 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
        <div className="flex items-center space-x-1">
          <div className="h-8 w-16 bg-gray-300 dark:bg-gray-700 rounded-tl-full rounded-bl-full" />
          <div className="h-8 w-16 bg-gray-300 dark:bg-gray-700" />
          <div className="h-8 w-16 bg-gray-300 dark:bg-gray-700 rounded-tr-full rounded-br-full" />
        </div>
      </div>

      {/* ===== Form Fields ===== */}
      <div className="space-y-5">
        {/* Campaign Name */}
        <div>
          <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded-full mb-2" />
          <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>

        {/* Subject */}
        <div>
          <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded-full mb-2" />
          <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>

        {/* Editor Area */}
        <div>
          <div className="h-4 w-24 bg-gray-300 dark:bg-gray-700 rounded-full mb-2" />
          <div className="h-[50vh] w-full bg-gray-200 dark:bg-gray-700 rounded-2xl" />
        </div>

        {/* Body Generators (chips) */}
        <div className="flex gap-3 mt-3 flex-wrap">
          <div className="h-8 w-40 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-8 w-36 bg-gray-200 dark:bg-gray-800 rounded-full" />
        </div>

        {/* List Selection */}
        <div className="mt-6">
          <div className="h-4 w-16 bg-gray-300 dark:bg-gray-700 rounded-full mb-3" />
          <div className="h-16 w-full bg-gray-200 dark:bg-gray-700 rounded-full mb-3" />
          <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonNewCampaign;
