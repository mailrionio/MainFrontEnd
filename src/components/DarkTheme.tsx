import { LuMoon, LuSun } from "react-icons/lu";
import { useUtil } from "@/context/UtilProvider";
import { useEffect, useState } from "react";

const DarkTheme = () => {
  const { theme, userPreffered, setTheme, setUserPreffered } = useUtil();
  const [isDarkMode, setIsDarkMode] = useState(theme !== "light");

  const toggleDarkMode = () => {
    const newState = !isDarkMode;
    setIsDarkMode(newState);

    if (newState) {
      localStorage.setItem("theme", "dark");
      setTheme("dark");
      setUserPreffered("dark");
    } else {
      localStorage.setItem("theme", "light");
      setTheme("light");
      setUserPreffered("light");
    }
  };

  // Sync with preferred theme only when userPreffered has a value
  useEffect(() => {
    // Only sync if userPreffered has been explicitly set
    if (userPreffered) {
      const prefers = userPreffered === "dark";
      setIsDarkMode(prefers);
      localStorage.setItem("theme", prefers ? "dark" : "light");
      setTheme(prefers ? "dark" : "light");
    } else {
      // If userPreffered is empty, maintain current theme state
      const currentTheme = theme !== "light";
      setIsDarkMode(currentTheme);
    }
  }, [userPreffered, theme, setTheme]);

  return (
    <div className="my-2 md:my-4 relative">
      <input
        type="checkbox"
        id="theme-toggle"
        hidden
        checked={isDarkMode}
        onChange={toggleDarkMode}
      />

      <label
        htmlFor="theme-toggle"
        className={`
          w-16 h-8 relative flex justify-between items-center cursor-pointer rounded-full
          transition-all duration-500 ease-in-out
          bg-gray-200 dark:bg-gray-900 pl-1.5 pr-2
        `}
      >
        {/* sliding circle */}
        <span
          className={`
            absolute top-[2px] left-[2.5px]
            w-[26px] h-[26px] rounded-full
            transition-all duration-500 ease-in-out
            bg-gray-400 dark:bg-gray-700
            shadow-[0_5px_10px_rgba(0,0,0,0.2)]
            ${isDarkMode ? "translate-x-8" : ""}
          `}
        />

        {/* Sun Icon */}
        <LuSun
          className={`
            w-4 h-4 text-gray-600 dark:text-primary-dark transition-all duration-500 ease-in-out z-10
            ${isDarkMode ? "opacity-100 text-white w-[16px] left-[8px]" : ""}
          `}
        />

        {/* Moon Icon */}
        <LuMoon
          className={`
            w-4 h-4 text-gray-600 dark:text-gray-200 opacity-40 transition-all duration-700 ease-in-out z-10
            ${isDarkMode ? "text-white opacity-100" : ""}
          `}
        />
      </label>
    </div>
  );
};

export default DarkTheme;
