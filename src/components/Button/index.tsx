import { FaArrowRight, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ReactNode } from "react";

interface ButtonProps {
  text: string;
  onClick?: (() => void | Promise<void>) | ((e: any) => Promise<void>);
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  to?: string | number;
  arrIcon?: boolean;
  plusIcon?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  variant?: "default" | "outline" | "danger";
  size?: "default" | "small";
  loading?: boolean;
}

const Button = ({
  text,
  onClick,
  className = "",
  type = "button",
  to,
  disabled = false,
  arrIcon = false,
  plusIcon = false,
  fullWidth = false,
  icon,
  variant = "default",
  size = "default",
  loading = false,
}: ButtonProps) => {
  const container = `
    group flex items-center justify-center rounded-lg transition-all ease-in-out
    relative z-10 select-none
    ${fullWidth ? "w-full" : "w-fit"}
    ${size === "small" ? "h-9 px-1 py-0.5 m-1" : "h-[45px] px-2 py-1 m-1.5"}
    ${
      disabled || loading
        ? "opacity-50 cursor-not-allowed pointer-events-none"
        : "cursor-pointer"
    }
  `;

  const variants = {
    default: `
      bg-primary text-white border border-primary px-2
      hover:bg-primary-dark hover:border-primary-dark disabled:cursor-not-allowed
      hover:[&_.add_icon]:rotate-180
      hover:[&_.arr]:translate-x-1/2
    `,
    outline: `
      bg-transparent text-gray-700 border border-gray-700 px-2
      hover:border-primary-dark hover:text-primary-dark disabled:border-gray-300 dark:disabled:border-gray-600
      hover:[&_.add_icon]:rotate-180
      hover:[&_.arr]:translate-x-1/2
      dark:text-gray-300 dark:border-gray-300
    `,
    danger: `
      bg-red-600 text-white border border-red-600 px-2
      hover:bg-red-500 hover:border-red-500
      hover:[&_.add_icon]:rotate-180
      hover:[&_.arr]:translate-x-1/2
    `,
  };

  const inner = `
    btn-text flex items-center justify-center w-full h-full font-medium cursor-pointer disabled:opacity-50
    ${size === "small" ? "text-sm" : "text-base"}
    ${variant === "outline" ? "font-poppins leading-5" : ""}
    ${disabled || loading ? "cursor-not-allowed" : ""}
  `;

  // Spinner component that matches button style
  const Spinner = () => (
    <div className="flex items-center justify-center animate-pulse">
      {text}
    </div>
  );

  return (
    <div className={`${container} ${variants[variant]} ${className}`.trim()}>
      {to ? (
        <Link to={to as string} className={inner}>
          {loading ? (
            <Spinner />
          ) : (
            <>
              {plusIcon && (
                <FaPlus className="add_icon mr-1 text-base transition-transform duration-500" />
              )}
              {icon && <span className="mr-1.5 flex items-center">{icon}</span>}
              <p>{text}</p>
              {arrIcon && (
                <div className="arr ml-1 w-9 transition-transform duration-500">
                  <FaArrowRight />
                </div>
              )}
            </>
          )}
        </Link>
      ) : (
        <button
          onClick={onClick}
          type={type}
          disabled={disabled || loading}
          className={inner}
        >
          {loading ? (
            <Spinner />
          ) : (
            <>
              {plusIcon && (
                <FaPlus className="add_icon mr-1 text-base transition-transform duration-500" size={size === "small" ? 12 : "auto"} />
              )}
              {icon && <span className="mr-1.5 flex items-center">{icon}</span>}
              <p>{text}</p>
              {arrIcon && (
                <div className="arr ml-1 transition-transform duration-500">
                  <FaArrowRight />
                </div>
              )}
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default Button;
