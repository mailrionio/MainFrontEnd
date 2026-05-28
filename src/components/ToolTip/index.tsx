import React, { useState } from "react";
import { cn } from "@/helpers/utils";

interface ToolTipProps {
  children: React.ReactNode;
  content: string;
  position?: "top" | "bottom" | "left" | "right";
  disabled?: boolean;
  handleClick?: (e: React.MouseEvent) => void;
  className?: string;
}

const ToolTip: React.FC<ToolTipProps> = ({
  children,
  content,
  position = "top",
  disabled = false,
  handleClick,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (disabled) {
    return (
      <div onClick={handleClick} className={className}>
        {children}
      </div>
    );
  }

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const arrowClasses = {
    top: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45",
    bottom: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45",
    left: "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45",
    right: "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rotate-45",
  };

  return (
    <div
      className={cn("relative inline-block", className)}
      onClick={handleClick}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}

      {/* Tooltip */}
      {isOpen && (
        <div
          className={cn(
            "absolute z-[2000] min-w-max px-3 py-1.5 text-sm font-medium text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 rounded-md shadow-lg whitespace-nowrap",
            positionClasses[position]
          )}
          role="tooltip"
        >
          {content}

          {/* Arrow */}
          <div
            className={cn(
              "absolute w-2.5 h-2.5 bg-gray-900 dark:bg-gray-100",
              arrowClasses[position]
            )}
          />
        </div>
      )}
    </div>
  );
};

export default ToolTip;