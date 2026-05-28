import { SlOptionsVertical } from "react-icons/sl";

const SkeletonOrganizations = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-2 animate-pulse">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col justify-between w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl p-2 shadow-sm"
        >
          <div className="flex items-center justify-between p-2 border-b border-gray-300 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600" />
              <div>
                <div className="w-24 h-3 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                <div className="w-20 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            </div>
            <SlOptionsVertical className="w-5 h-5 text-gray-300 dark:text-gray-600" />
          </div>

          <div className="flex items-center p-4 space-x-[-10px]">
            {[1, 2, 3].map((c) => (
              <div
                key={c}
                className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full border-2 border-gray-300 dark:border-gray-700"
              />
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-gray-300 dark:border-gray-700 p-3">
            <div className="w-28 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="w-10 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonOrganizations;
