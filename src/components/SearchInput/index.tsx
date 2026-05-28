import { ChangeEvent, useEffect, useState } from "react";
import { useUtil } from "@/context/UtilProvider";
import { FiSearch } from "react-icons/fi";

const SearchInput = () => {
  const [searchValue, setSearchValue] = useState("");
  const { usePageSearch, setSearchQuery } = useUtil();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  useEffect(() => {
    setSearchQuery(searchValue);
  }, [searchValue, setSearchQuery]);

  return (
    <div className="hidden md:flex items-center justify-center px-2.5 w-full">
      <div className="relative flex items-center w-full max-w-md">
        {/* Search Icon */}
        <FiSearch className="absolute left-3.5 w-5 h-5 text-gray-500 dark:text-gray-400 pointer-events-none" />

        {/* Input */}
        <input
          type="text"
          placeholder={`Search ${usePageSearch.content}`}
          value={searchValue}
          onChange={handleChange}
          className={`
            w-full h-10 pl-11 pr-4
            bg-white dark:bg-gray-800
            border border-gray-300 dark:border-gray-600 rounded-md
            text-base text-gray-900 dark:text-white
            placeholder:text-gray-500 dark:placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
            transition-all duration-200 hover:border-primary
          `}
        />
      </div>
    </div>
  );
};

export default SearchInput;