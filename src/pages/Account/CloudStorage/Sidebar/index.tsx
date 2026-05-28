import HeadingEffect from "@/components/TransitionEffects/Heading";
import { Link, useNavigate } from "react-router-dom";
import SearchInput from "@/components/SearchInput";
import { FaRegFolder } from "react-icons/fa6";
import { MdOutlineArrowBack } from "react-icons/md";
import { useQueryParams } from "@/helpers";
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import UploadFile from "../UploadFile";
import { BiTrash } from "react-icons/bi";

interface Props {
  children?: React.ReactNode;
  closeSidebar: () => void;
  toggleSidebar: boolean;
}

function Sidebar({ closeSidebar, toggleSidebar, children }: Props) {
  const checkURL = useQueryParams("checkpoint");
  const openSidebar = useQueryParams("openSidebar");  
  const navigate = useNavigate();
  const [uploadFile, setUploadFile] = useState(false);

  return (
    <div
      className={`flex w-full h-full overflow-auto transition-all duration-300 ${
        toggleSidebar ? "showSidebar" : ""
      }`}
    >
      {/* Upload Modal */}
      {uploadFile && (
        <UploadFile
          handleClose={() => {
            setUploadFile(false);
            window.location.reload();
          }}
        />
      )}

      {/* Mobile Overlay */}
      {openSidebar && <div
        className="fixed inset-0 h-[calc(100dvh-80px)] mt-20 bg-black/70 bg-opacity-50 z-30 md:hidden"
        onClick={closeSidebar}
      />}

      {/* Sidebar */}
      <div
        className={`
          fixed md:relative top-0 left-0 bg-gray-50 dark:bg-gray-800 h-[calc(100vh-80px)] mt-20 w-72 md:w-72
          border-r border-gray-200 dark:border-gray-700 z-40 transform transition-transform
          duration-300 ease-in-out flex flex-col
          ${toggleSidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex flex-col justify-between h-full pt-2">
          {/* Top Section */}
          <div className="flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-4 pb-2 border-b border-gray-200 dark:border-gray-700 mb-2">
              <div className="flex items-center">
                <button
                  onClick={() => navigate(-1)}
                  className="cursor-pointer p-1 mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <MdOutlineArrowBack className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <HeadingEffect>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    Cloud Storage
                  </h3>
                </HeadingEffect>
              </div>

              {/* Mobile Close & Search */}
              <div className="flex items-center gap-2 md:hidden">
                <SearchInput />
                <button
                  onClick={closeSidebar}
                  className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-gray-600 dark:text-gray-400"
                  >
                    <path
                      d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Upload Button */}
            <div className="px-2.5 mb-4">
              <button
                onClick={() => setUploadFile(true)}
                className="w-full flex items-center justify-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-orange-500 text-white hover:bg-primary transition-colors"
              >
                <FaPlus className="w-4 h-4" />
                <p className="text-sm font-medium">Upload new file</p>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="px-2.5 space-y-1">
              <Link
                to="/cloud-storage?checkpoint=all-files"
                className={`group relative flex items-center h-10 px-4 rounded-2xl transition-all ${
                  checkURL === "all-files"
                    ? "bg-orange-50 dark:bg-orange-900/20 text-primary dark:text-primary-dark"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {checkURL === "all-files" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-orange-500 rounded-r-full" />
                )}
                <div className="flex items-center w-full">
                  <FaRegFolder
                    className={`w-5 h-5 mr-2.5 ${
                      checkURL === "all-files"
                        ? "text-primary dark:text-primary-dark"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  />
                  <span className="text-sm font-medium">All files</span>
                </div>
              </Link>

              <Link
                to="/cloud-storage?checkpoint=trash"
                className={`group relative flex items-center h-10 px-4 rounded-2xl transition-all ${
                  checkURL === "trash"
                    ? "bg-orange-50 dark:bg-orange-900/20 text-primary dark:text-primary-dark"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {checkURL === "trash" && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-orange-500 rounded-r-full" />
                )}
                <div className="flex items-center w-full">
                  <BiTrash
                    className={`w-5 h-5 mr-2.5 ${
                      checkURL === "trash"
                        ? "text-primary dark:text-primary-dark"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  />
                  <span className="text-sm font-medium">Trash</span>
                </div>
              </Link>
            </nav>
          </div>

          {/* Bottom Storage Info */}
          <div className="border-t border-gray-200 dark:border-gray-700 mt-2 p-4">
            <div className="flex items-start">
              <div className="mr-2.5 mt-0.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-gray-600 dark:text-gray-400"
                >
                  <path
                    d="M6 6.25V8.25M10 6.25V8.25M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22ZM6 16V18M10 16V18M14 7.25H18M14 17H18M2 12H22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Storage
                </h3>
                <div className="mt-2 w-full h-2 bg-gray-800 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: "26%" }}
                  />
                </div>
                <p className="mt-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <span className="text-primary dark:text-primary-dark">8.32GB</span> of 32GB used
                </p>
                <button className="mt-3 w-full py-2 px-4 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  Upgrade
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-800 h-[calc(100vh-80px)] mt-20">
        {children}
      </div>
    </div>
  );
}

export default Sidebar;
