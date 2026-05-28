import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import React, { FC, memo } from "react";
import { cn } from "@/helpers/utils";

interface InputFieldProps {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  name: string;
  classes?: string;
  inputClassName?: string;
  hideInputStyle?: boolean;
  value: string;
  placeholder: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined
  togglePassword?: () => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const InputField: FC<InputFieldProps> = ({
  handleChange,
  type = "text",
  name,
  classes = "",
  inputClassName,
  hideInputStyle = false,
  value,
  placeholder,
  label,
  required = false,
  disabled = false,
  autoComplete,
  onBlur,
  togglePassword,
  onKeyPress,
}) => {
  const isPassword = name === "password" || "confirmPassword";
  const showToggle = isPassword && togglePassword;

  return (
    <div className={`w-full mt-4 ${classes}`}>
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className={`
          block text-base font-medium text-gray-700 dark:text-gray-300
          ${disabled ? "text-gray-400 dark:text-gray-500" : ""}
        `}
        >
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      {/* Input Container */}
      <div className="mt-1 relative">
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={handleChange}
          onKeyPress={onKeyPress}
          onBlur={onBlur}
          required={required}
          autoComplete={autoComplete}
          disabled={disabled}
          className={cn(
            `
            block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5
            text-base font-medium text-gray-900 placeholder:text-gray-500
            hover:border-primary/60 transition-all duration-200
            focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30
            dark:disabled:bg-gray-600 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
            dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400
            dark:hover:disabled:border-transparent
          `,
            showToggle ? "pr-10" : "",
            inputClassName ? inputClassName : "",
            hideInputStyle && "border-none! outline-none! ring-none! focus:border-transparent! focus:ring-transparent!"
          )}
        />

        {/* Password Toggle */}
        {showToggle && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-primary transition-colors"
            aria-label={type === "password" ? "Show password" : "Hide password"}
          >
            {type === "password" ? (
              <AiOutlineEye className="w-5 h-5" />
            ) : (
              <AiOutlineEyeInvisible className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default memo(InputField);
