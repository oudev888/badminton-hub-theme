import React from "react";

interface CheckboxProps {
  id?: string;
  name?: string;
  label: React.ReactNode;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string; // For the container div
  error?: string;
  helperText?: string;
  defaultChecked?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  name,
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  className = "",
  error,
  helperText,
  defaultChecked,
  size = "md",
}) => {
  const baseCheckboxClasses = `
    rounded-md
    border-gray-300 
    focus:ring-indigo-500 
    focus:ring-offset-0 
    disabled:opacity-50 
    checkbox-primary
    disabled:cursor-not-allowed
    transition
    duration-150
    ease-in-out
    checkbox
  `
    .trim()
    .replace(/\s+/g, " ");

  const getSizeClasses = () => {
    switch (size) {
      case "xs":
        return "checkbox-xs";
      case "sm":
        return "checkbox-sm";
      case "lg":
        return "checkbox-lg";
      case "md":
      default:
        return "checkbox-md";
    }
  };

  const errorClasses = error ? "border-red-500" : "";

  return (
    <div className={`w-auto ${className}`}>
      <div className="relative flex items-center">
        <div className="flex h-5 items-center">
          <input
            id={id}
            name={name}
            type="checkbox"
            defaultChecked={defaultChecked}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            required={required}
            className={`${baseCheckboxClasses} ${getSizeClasses()} ${errorClasses}`}
          />
        </div>
        <div className="ml-3 text-base">
          <label
            htmlFor={id}
            className={`font-normal cursor-pointer ${
              error ? "text-red-700" : "text-gray-700"
            } ${disabled ? "cursor-not-allowed text-gray-500" : ""}`}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {helperText && !error && (
            <p className="text-gray-500">{helperText}</p>
          )}
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-600 pl-7">{error}</p>}
    </div>
  );
};

export default Checkbox;
