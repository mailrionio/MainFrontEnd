import React, { useEffect } from "react";
import { MdClose } from "react-icons/md";
import ToolTip from "../ToolTip";
import { cn } from "@/helpers/utils";

interface IModalProps {
  title: string;
  subTitle?: string;
  children: React.ReactNode;
  handleClose: () => void;
  width?: string;
  height?: string;
  maxWidth?: string;
}

const GeneralModal = ({
  title,
  subTitle,
  children,
  handleClose,
  width,
  height = "auto",
  maxWidth,
}: IModalProps) => {
  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [handleClose]);

  return (
    <div
      className={cn("fixed inset-0 z-10002 h-full w-full flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm")}
      onClick={handleClose}
    >
      <div
        className={cn(
          "bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-auto w-[90%] max-w-md",
          width && width,
          maxWidth && maxWidth
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between p-5 pb-2 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              {subTitle && (
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {subTitle}
                </p>
              )}
            </div>

            <ToolTip content="Close (Esc)" position="left">
              <button
                onClick={handleClose}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white text-3xl font-light leading-none transition-colors"
                aria-label="Close modal"
              >
                <MdClose />
              </button>
            </ToolTip>
          </div>

          {/* Body */}
          <div className={cn("flex-1 overflow-y-auto p-5 pt-2 max-h-[80vh]", height && height)}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default GeneralModal;
