import React, { FC } from "react";

interface SelectFieldProps {
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  name: string;
  classes?: string;
  value: string;
  label: string;
  required: boolean;
  disabled?: boolean;
  options: string[];
}

const SelectField: FC<SelectFieldProps> = ({
  handleChange,
  name,
  classes = "",
  value,
  label,
  required,
  options,
  disabled = false,
}) => {
  return (
    <div className={`w-full mt-6 ${classes}`}>
      {/* Label */}
      <label
        htmlFor={name}
        className={`
          block mb-1 text-base font-medium text-gray-700 dark:text-gray-300
          ${disabled ? "text-gray-400 dark:text-gray-500" : ""}
        `}
      >
        {label} {required && <span className="text-red-600">*</span>}
      </label>

      {/* Select Group */}
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          required={required}
          disabled={disabled}
          className={`
            w-full h-12 px-3.5 py-2.5
            bg-transparent border border-gray-300 dark:border-gray-600
            rounded-lg text-base font-medium text-gray-900 dark:text-white
            focus:border-primary focus:ring-2 focus:ring-primary/30
            disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 dark:disabled:bg-gray-800
            dark:bg-gray-800
            appearance-none
          `}
        >
          {options.map((option, index) => (
            <option
              key={`${name}-${index}`}
              value={option}
              className="text-gray-900 dark:text-white bg-white dark:bg-gray-900"
            >
              {option}
            </option>
          ))}
        </select>

        {/* Dropdown Arrow */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-500 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SelectField;