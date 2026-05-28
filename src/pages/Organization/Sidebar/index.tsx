import { useOrganizationContext } from "@/context/OrganizationContext";
import { HiOutlineDocument, HiOutlineTrash } from "react-icons/hi";
import { RiMegaphoneLine, RiSpam2Line } from "react-icons/ri";
import { useMailingContext } from "@/context/MailingContext";
import React, { useEffect, useState } from "react";
import { LuList, LuMail, LuSend } from "react-icons/lu";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import verified from "@/assets/verified.svg";
import SearchInput from "@/components/SearchInput/index";
import { FaArrowLeft, FaPlus } from "react-icons/fa";
import ButtonSpinner from "@/components/ButtonSpiner";
import {
  useGetOrganization,
  useGetAllUserAssociatedToOrganization,
} from "@/services/organization/use-organization";
import { HiOutlineArchiveBox } from "react-icons/hi2";
import { cn } from "@/helpers/utils";

interface Props {
  children?: React.ReactNode;
  closeSidebar: () => void;
  toggleSidebar: boolean;
}

const Sidebar = ({ closeSidebar, toggleSidebar, children }: Props) => {
  const {
    selectedOrganization: { id },
  } = useOrganizationContext();
  const { mailCount, setStartReading } = useMailingContext();
  const location = useLocation();
  const [activePath, setActivePath] = useState<string>("");
  const params = useSearchParams()[0];
  const getAdmin = params.get("admin");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(!!getAdmin)
  }, [getAdmin, params])

  // Use the service hooks instead of manual API calls
  const { data, isLoading: orgLoading } = useGetOrganization(id);
  const { data: membersData, isLoading: membersLoading } =
    useGetAllUserAssociatedToOrganization(id);
  const isLoading = orgLoading || membersLoading;
  const org = data?.accounts?.attributes?.organization;

  const navLinks = [
    { name: "Inbox", path: "inbox", icon: <LuMail />, count: mailCount },
    { name: "Sent", path: "sent", icon: <LuSend /> },
    { name: "Drafts", path: "drafts", icon: <HiOutlineDocument /> },
    { name: "Spam", path: "spam", icon: <RiSpam2Line /> },
    { name: "Trash", path: "trash", icon: <HiOutlineTrash /> },
    { name: "List Management", path: "list-management", icon: <LuList /> },
    { name: "Campaigns", path: "campaigns", icon: <RiMegaphoneLine /> },
    { name: "Tools", path: "tools", icon: <HiOutlineArchiveBox /> },
  ];

  useEffect(() => {
    const path = location.pathname;

    if (path.includes("/new-campaign") || path.includes("/campaigns") || path.includes("/campaign-stats") || path.includes("/campaign-clicks")) {
      setActivePath("campaigns");
    } else if (path.includes("/inbox")) {
      setActivePath("inbox");
    } else if (path.includes("/sent")) {
      setActivePath("sent");
    } else if (path.includes("/drafts")) {
      setActivePath("drafts");
    } else if (path.includes("/spam")) {
      setActivePath("spam");
    } else if (path.includes("/trash")) {
      setActivePath("trash");
    } else if (path.includes("/list-management")) {
      setActivePath("list-management");
    } else if (path.includes("/tools")) {
      setActivePath("tools");
    } else {
      setActivePath("");
    }
  }, [location.pathname]);

  return (
    <div
      className={`relative h-[calc(100dvh-80px)] mt-20 overflow-hidden flex w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100`}
    >
      {/* Mobile Overlay */}
      {toggleSidebar && (
        <div
          className="fixed top-0 left-0 w-full h-[calc(100dvh-80px)] mt-20 bg-black/50 z-30 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`absolute md:static top-0 left-0 h-full w-72 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col z-40 transform transition-all duration-300 ${
          toggleSidebar
            ? "translate-x-0"
            : "-translate-x-80 md:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <Link to="/organizations">
            <div className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">
              <FaArrowLeft />
            </div>
          </Link>
          <div className="flex items-center ml-3">
            {isLoading ? (
              <ButtonSpinner />
            ) : (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 dark:border-gray-600">
                  <img
                    src={data?.accounts?.attributes?.logo}
                    alt="Org Logo"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <div className="flex items-center text-sm font-medium">
                    {data?.accounts?.attributes?.organization}
                    {data?.accounts?.attributes?.verified_date !== null && (
                      <img
                        src={verified}
                        alt="verified"
                        className="ml-1 w-4 h-4"
                      />
                    )}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {data?.accounts?.attributes?.hostname || ""}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden p-3 border-b border-gray-200 dark:border-gray-700">
          <SearchInput />
        </div>

        {/* Compose Button */}
        <div className="flex justify-center px-4 my-2">
          <Link
            to={`/organization/${org}/compose-new-mail${isAdmin ? "?admin=true" : ""}`}
            className="flex items-center justify-center w-full border border-gray-200 dark:border-gray-700 rounded-lg py-2 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            onClick={() => localStorage.removeItem("drafts")}
          >
            <FaPlus className="text-primary" />
            <p className="ml-2 text-sm font-medium">Compose</p>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col mt-2 px-2 space-y-1 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = activePath === link.path;

            return (
              <Link
                key={link.name}
                to={`/organization/${org}/${link.path}${isAdmin ? "?admin=true" : ""}`}
                onClick={() => {
                  setStartReading(false);
                  closeSidebar();
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-primary-dark/10 text-primary font-semibold"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-lg ${
                      isActive ? "text-primary" : "text-gray-500"
                    }`}
                  >
                    {link.icon}
                  </span>
                  <p className="text-sm">{link.name}</p>
                </div>

                {link.count && link.count > 0 && (
                  <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">
                    {link.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={cn("flex-1 h-full")}>{children}</main>
    </div>
  );
};

export default Sidebar;
