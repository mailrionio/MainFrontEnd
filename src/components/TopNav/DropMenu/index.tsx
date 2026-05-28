import { MdPowerSettingsNew, MdSettings } from "react-icons/md";
import { logoutUser } from "@/services/auth/use-auth";
import { FaRegCircleUser } from "react-icons/fa6";
import { useUser } from "@/context/AppProvider";
import DarkTheme from "@/components/DarkTheme";
import { Link } from "react-router-dom";
import UserInfo from "../../UserInfo";
import React from "react";

interface DropDownMenuProps {
  open: boolean;
}

const DropDownMenu: React.FC<DropDownMenuProps> = ({ open }) => {
  const { user } = useUser();

  const logout = () => {
    logoutUser();
  };

  return (
    <div
      className={`
        flex flex-col items-start w-max p-4 rounded-lg border border-gray-300 dark:border-gray-700
        bg-white dark:bg-gray-800 shadow-md md:shadow-lg z-10 cursor-pointer relative
        transition-all duration-500 ease-in-out
        ${open ? "h-auto" : "h-0 overflow-hidden"}
      `}
    >
      {/* User Info */}
      <UserInfo name={user.name} email={user.email} />

      {/* Account Settings */}
      <Link
        to="/account-settings"
        className="flex items-center w-full py-2.5 px-0 text-sm border-t border-b border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-normal hover:text-primary dark:hover:text-primary-dark transition-colors"
      >
        <MdSettings className="mr-2" />
        Account Settings
      </Link>

      {/* Dropdown List */}
      <div className="w-full border-b border-gray-300 dark:border-gray-700">
        <div className="flex flex-col w-full">
          {/* List Items – Add your links here */}
          <Link
            to="/account-settings"
            className="flex items-center h-10 px-0 text-sm font-normal text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary-dark transition-colors"
          >
            <FaRegCircleUser className="mr-2" />
            Profile
          </Link>
          {/* Repeat for other items */}
        </div>
      </div>

      {/* Theme Accessibility */}
      <div className="flex items-center justify-between w-full border-b border-gray-300 dark:border-gray-700">
        <p className="text-left text-gray-700 dark:text-gray-300 text-sm">Theme</p>
        <DarkTheme /> {/* Assuming this is your theme toggle component */}
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="cursor-pointer flex items-center justify-between w-full py-2 text-red-600 dark:text-red-500 text-base font-medium hover:text-red-700 dark:hover:text-red-400 transition-all duration-300"
      >
        Logout
        <MdPowerSettingsNew />
      </button>
    </div>
  );
};

export default DropDownMenu;
