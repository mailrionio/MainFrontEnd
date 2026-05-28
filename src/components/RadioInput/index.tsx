import React from "react";

interface RadioInputProps {
  checked: boolean;
  onChange: () => void;
  htmlFor?: string;
  name?: string;
  value?: string;
}

const RadioInput: React.FC<RadioInputProps> = ({
  checked,
  onChange,
  htmlFor,
  name,
  value,
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className="inline-block cursor-pointer select-none"
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        id={htmlFor}
        className="sr-only"
      />

      {/* Toggle Switch */}
      <span
        className={`
          relative inline-block w-10 h-5 rounded-full transition-colors duration-300
          ${checked 
            ? "bg-primary dark:bg-primary-dark" 
            : "bg-gray-300 dark:bg-gray-600"
          }
        `}
      >
        <span
          className={`
            absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-md
            transform transition-transform duration-300
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
        />
      </span>
    </label>
  );
};

export default RadioInput;