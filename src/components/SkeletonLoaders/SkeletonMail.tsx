const SkeletonMail = ({ count = 4 }: { count?: number }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="flex items-center my-2 animate-pulse">
          <div className="w-4 h-4 rounded-sm bg-gray-300 dark:bg-gray-700 mr-2"></div>

          <div className="w-full border rounded-lg p-3 bg-gray-200 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              {/* Profile */}
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                <div className="ml-3">
                  <div className="w-24 h-3 rounded bg-gray-300 dark:bg-gray-700"></div>
                </div>
              </div>

              {/* Time */}
              <div className="w-10 h-3 rounded bg-gray-300 dark:bg-gray-700"></div>
            </div>

            {/* Subject */}
            <div className="mt-2 w-40 h-3 rounded bg-gray-300 dark:bg-gray-700"></div>
          </div>
        </div>
      ))}
    </>
  );
};

export default SkeletonMail;
