import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";

const Filters = () => {
  const [checkedFilters, setCheckedFilters] = useState<string[]>([]);

  const filters = [
    "LinkedIn",
    "Facebook",
    "Twitter (X)",
    "No email",
    "No phone",
    "No website",
    "No address",
    "With phone",
    "Both phone and email",
  ];

  // Load filters from URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const filtersParam = urlParams.getAll("filter");
    setCheckedFilters(filtersParam);
  }, []);

  const handleGetFilters = (filter: string) => {
    const updatedFilters = checkedFilters.includes(filter)
      ? checkedFilters.filter((f) => f !== filter)
      : [...checkedFilters, filter];

    setCheckedFilters(updatedFilters);
    updateURLParams(updatedFilters);
  };

  const updateURLParams = (filters: string[]) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.delete("filter");
    filters.forEach((filter) => urlParams.append("filter", filter));
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${urlParams.toString()}`
    );
  };

  const handleRemoveFilters = () => {
    setCheckedFilters([]);
    updateURLParams([]);
  };

  return (
    <div className="w-72 p-4 space-y-4 md:w-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-300 dark:border-gray-700 pb-2">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filters
        </h1>
        <button
          onClick={handleRemoveFilters}
          className="text-sm font-medium text-primary hover:underline"
        >
          reset
        </button>
      </div>

      {/* Desktop Checkboxes */}
      <div className="hidden md:space-y-3">
        {filters.map((filter) => (
          <div key={filter} className="flex items-center justify-between">
            <label
              htmlFor={filter}
              className="text-sm font-medium text-secondary cursor-pointer"
            >
              {filter}
            </label>
            <input
              type="checkbox"
              id={filter}
              name={filter}
              checked={checkedFilters.includes(filter)}
              onChange={() => handleGetFilters(filter)}
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
          </div>
        ))}
      </div>

      {/* Mobile Select */}
      <select
        multiple
        value={checkedFilters}
        onChange={(e) =>
          handleGetFilters(e.target.value)
        }
        className="block md:hidden w-full p-3 rounded-md border border-secondary text-secondary bg-white dark:bg-gray-800 focus:border-primary focus:ring-1 focus:ring-primary"
      >
        {filters.map((filter) => (
          <option
            key={filter}
            value={filter}
            className="text-secondary bg-white dark:bg-gray-800"
          >
            {filter}
          </option>
        ))}
      </select>

      {/* Selected Filters (Mobile Only) */}
      {checkedFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 md:hidden">
          <p className="text-sm text-gray-600 dark:text-gray-300">selected:</p>
          {checkedFilters.map((filter) => (
            <div
              key={filter}
              className="flex items-center gap-1 px-2 py-1 text-sm font-medium text-primary bg-orange-50 dark:bg-orange-900/20 rounded-md"
            >
              <span>{filter}</span>
              <button
                onClick={() => handleGetFilters(filter)}
                className="text-red-600 hover:text-red-700 font-bold"
                aria-label={`Remove ${filter} filter`}
              >
                <MdClose />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Filters;