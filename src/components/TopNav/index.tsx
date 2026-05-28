import { extractFirstNameUptoSpace, getCurrentDate } from "@/helpers";
import TextEffect from "../TransitionEffects/Text";
import { useUtil } from "@/context/UtilProvider";
import { useUser } from "@/context/AppProvider";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import GenerateImage from "../GenerateImage";
import SearchInput from "../SearchInput";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DropDownMenu from "./DropMenu";
import ToolTip from "../ToolTip";
import { useEffect, useState, useRef } from "react";
import { cn } from "@/helpers/utils";
import { FaBell } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

interface TopNavProps {
  openSidebar: () => void;
}

const TopNav = ({ openSidebar }: TopNavProps) => {
  const navigate = useNavigate();
  const [toggleDropdown, setToggleDropdown] = useState<boolean>(false);
  const { usePageSearch } = useUtil();
  const datenow = getCurrentDate();
  const datenowShort = getCurrentDate("short");
  const { user } = useUser();
  const { pathname } = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userInfoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setToggleDropdown(false);
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isClickInsideDropdown = dropdownRef.current?.contains(target);
      const isClickOnToggle = userInfoRef.current?.contains(target);

      if (!isClickInsideDropdown && !isClickOnToggle) {
        setToggleDropdown(false);
      }
    };

    if (toggleDropdown) {
      // Use a small delay to avoid closing immediately when opening
      const timeoutId = setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 0);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [toggleDropdown]);

  return (
    <div
      className={cn(
        "fixed top-0 left-0 z-10001 flex justify-between items-center h-20 w-full px-4 md:px-6 bg-white/70 dark:bg-gray-800/95 shadow-md dark:shadow-lg transition-all duration-300 backdrop-blur-sm",
        toggleDropdown && "overflow-visible"
      )}
    >
      {/* Toggle & Logo */}
      <div className="flex items-center">
        {/* Toggle (hidden on lg+) */}
        {["/organization/", "/cloud-storage"].some((route) =>
          pathname.includes(route)
        ) && (
          <button
            onClick={() => {
              // Handle cloud-storage routes with URL query parameter
              if (pathname.includes("/cloud-storage")) {
                const searchParams = new URLSearchParams(window.location.search);
                const currentOpenSidebar = searchParams.get("openSidebar");
                
                // Toggle the sidebar: if open, close it; if closed, open it
                if (currentOpenSidebar === "true") {
                  // Remove openSidebar parameter while preserving others (like checkpoint)
                  searchParams.delete("openSidebar");
                  const newQuery = searchParams.toString();
                  navigate(`${pathname}${newQuery ? `?${newQuery}` : ""}`, { replace: true });
                } else {
                  // Add openSidebar parameter while preserving others
                  searchParams.set("openSidebar", "true");
                  navigate(`${pathname}?${searchParams.toString()}`, { replace: true });
                }
              } else {
                // Handle organization routes with state
                openSidebar();
              }
            }}
            className="flex sm:hidden items-center justify-center mr-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary-dark transition-colors"
            aria-label="Toggle sidebar"
          >
            <HiOutlineMenuAlt2 className="w-auto h-8" />
          </button>
        )}

        {/* Logo & Date */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <img
              src="/Mailrion/Logo-main.png"
              alt="mailrion logo"
              className="w-24 md:w-32 h-auto hidden md:block ml-2 md:ml-4"
            />
            <img
              src="/Mailrion/logomark.png"
              alt="mailrion logo"
              className="w-8 h-auto md:hidden"
            />
          </Link>
          <div className="hidden lg:block ml-2 mt-2 text-gray-600 dark:text-gray-400 text-base lg:text-lg font-light">
            <TextEffect>{datenow}</TextEffect>
          </div>
          <div className="flex-none lg:hidden ml-2 sm:ml-5 mt-2 text-gray-600 dark:text-gray-400 text-sm font-light">
            <TextEffect>{datenowShort}</TextEffect>
          </div>
        </div>
      </div>

      {/* Search & Actions */}
      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Search (hidden on mobile) */}
        <div>{usePageSearch.show && <SearchInput />}</div>

        {/* Action Icons (notifications, button) */}
        <div className="flex items-center">
          {/* Notifications */}
          <ToolTip content="Notifications" position="bottom">
            <button
              className="relative flex items-center justify-center w-auto h-auto text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-dark transition-colors"
              aria-label="Notifications"
            >
              <FaBell />
              <span className="absolute -top-2 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2">
                0
              </span>
            </button>
          </ToolTip>
        </div>

        {/* User Info & Dropdown */}
        <div ref={userInfoRef} className="flex items-center">
          {/* Desktop User */}
          <div className="hidden md:flex items-center space-x-2">
            <GenerateImage name={user.name} />
            <p className="ml-1 text-gray-700 dark:text-gray-300 text-base font-medium">
              {extractFirstNameUptoSpace(user.name)}
            </p>
            <ToolTip content="Account info" position="left">
              <button
                onClick={() => setToggleDropdown(!toggleDropdown)}
                className="flex items-center justify-center w-auto h-24 cursor-pointer text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-dark transition-colors"
                aria-label="Toggle dropdown"
              >
                <MdKeyboardArrowDown />
              </button>
            </ToolTip>
          </div>

          {/* Mobile User */}
          <div className="md:hidden flex items-center">
            <GenerateImage name={user.name} />
            <button
              onClick={() => setToggleDropdown(!toggleDropdown)}
              className="ml-2 flex items-center justify-center w-4 md:w-24 h-auto cursor-pointer text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-dark transition-colors"
              aria-label="Toggle dropdown"
            >
              <MdKeyboardArrowDown />
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for Dropdown */}
      {toggleDropdown && (
        <div
          className="fixed inset-0 bg-transparent z-20 md:hidden"
          onClick={() => setToggleDropdown(false)}
        />
      )}

      {/* Dropdown Menu */}
      {toggleDropdown && (
        <div
          ref={dropdownRef}
          className="absolute top-full right-0 mt-2 z-30 w-72"
        >
          <DropDownMenu open={toggleDropdown} />
        </div>
      )}
    </div>
  );
};

export default TopNav;
