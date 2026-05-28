// index.tsx (updated with Tailwind classes)
import { Link, To, useNavigate } from "react-router-dom";
import HeadingEffect from "../TransitionEffects/Heading";
import { BsArrowLeft } from "react-icons/bs";
import React from "react";

interface Props {
  backLink?: string | number;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  useBackArrow?: boolean;
}

const PageHeader = ({
  backLink,
  useBackArrow,
  subtitle,
  title,
  children,
}: Props) => {
  const navigate = useNavigate();

  return (
    <header className="border-b border-gray-300 dark:border-gray-700 mb-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center pb-4 md:pb-0">
        <HeadingEffect>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
            {useBackArrow && (
              <Link
                to="#"
                onClick={() => navigate(backLink as To)}
                className="inline-flex items-center justify-center w-8 h-8 -ml-1 text-primary hover:text-primary-dark transition-colors"
                aria-label="Go back"
              >
                <BsArrowLeft className="w-5 h-5" />
              </Link>
            )}
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 -mt-1 md:mt-0">
              {subtitle}
            </p>
          )}
        </HeadingEffect>

        {children && (
          <div className="flex items-center justify-start md:justify-end mt-3 md:mt-0 space-x-2">
            {children}
          </div>
        )}
      </div>
    </header>
  );
};

export default PageHeader;
