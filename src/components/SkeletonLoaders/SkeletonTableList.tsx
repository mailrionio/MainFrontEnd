const SkeletonTableList = ({ rows = 6 }: { rows?: number }) => {
  return (
    <div className="animate-pulse">
      <table className="w-full border border-gray-300 dark:border-gray-500 rounded-lg text-left text-sm">
        <thead className="bg-gray-100 dark:bg-gray-500">
          <tr className="border-b border-gray-300 dark:border-gray-500">
            <th className="p-3 font-semibold text-gray-700 flex items-center">
              <div className="w-2 lg:w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded mr-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-12 lg:w-24"></div>
            </th>
            <th className="p-3 font-semibold text-gray-700">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16 lg:w-28"></div>
            </th>
            <th className="p-3 font-semibold text-gray-700">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-18 lg:w-36"></div>
            </th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr
              key={index}
              className={`border-b border-gray-200 ${
                index % 2 === 0 ? "bg-gray-50 dark:bg-gray-400" : "bg-white dark:bg-gray-600"
              }`}
            >
              <td className="p-3 flex items-center">
                <div className="w-2 lg:w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded mr-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20 lg:w-40"></div>
              </td>
              <td className="p-3">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-12 lg:w-24"></div>
              </td>
              <td className="p-3">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-8 lg:w-16"></div>
              </td>
              <td className="p-3 text-right">
                <div className="h-4 w-3 lg:w-5 bg-gray-300 dark:bg-gray-700 rounded ml-auto"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonTableList;
