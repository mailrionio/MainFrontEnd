// src/components/Checkbox.tsx
import React, { useState } from "react";

interface CheckboxProps {
  checked?: boolean;           // controlled
  defaultChecked?: boolean;    // uncontrolled
  onChange?: (checked: boolean) => void;
  name?: string;
  value?: string;
  id?: string;
  variant?: "default" | "primary"; // optional: use orange instead of green
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  name,
  value,
  id,
  variant = "default",
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleChange = () => {
    const newChecked = !checked;
    if (!isControlled) setInternalChecked(newChecked);
    onChange?.(newChecked);
  };

  const onColor = variant === "primary" ? "bg-primary" : "bg-toggle-on";
  const onColorDark = variant === "primary" ? "dark:bg-primary-dark" : "bg-green-400";

  return (
    <label
      className={`
        relative inline-block cursor-pointer select-none
        ${checked ? "checked" : ""}
      `}
      htmlFor={id}
    >
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        id={id}
        className="sr-only" // Tailwind: screen-reader only
      />

      {/* Toggle track */}
      <span
        className={`
          relative inline-block w-[38px] h-[18px] rounded-full
          transition-colors duration-300
          ${checked ? `${onColor} ${onColorDark}` : "bg-toggle-off"}
        `}
      >
        {/* Toggle knob */}
        <span
          className={`
            absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white
            transition-transform duration-300
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
        />
      </span>
    </label>
  );
};

export default Checkbox;