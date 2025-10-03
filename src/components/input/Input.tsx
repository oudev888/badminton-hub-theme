import React, { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@/components/icons";

interface InputProps {
  id?: string;
  name?: string;
  type?: "text" | "email" | "password" | "tel" | "url" | "search" | "number";
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  variant?: "default" | "rounded" | "outlined" | "filled";
  size?: "sm" | "md" | "lg";
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  autoComplete?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  showPasswordToggle?: boolean;
}

export const Input: React.FC<InputProps> = ({
  id,
  name,
  type = "text",
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  required = false,
  className = "",
  variant = "default",
  size = "md",
  error,
  helperText,
  leftIcon,
  rightIcon,
  autoComplete,
  maxLength,
  minLength,
  pattern,
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const actualType =
    type === "password" && showPasswordToggle && showPassword ? "text" : type;
  const getVariantClasses = () => {
    // border border-gray-300
    switch (variant) {
      case "rounded":
        return "rounded-lg  bg-[#FAFAFF] focus:ring-indigo-300 focus:border-indigo-300";
      case "outlined":
        return "rounded-md border-2 border-gray-300 bg-[#FAFAFF] focus:ring-indigo-300 focus:border-indigo-300";
      case "filled":
        return "rounded-md bg-[#FAFAFF] border border-gray-300 focus:ring-indigo-300 focus:border-indigo-300 focus:bg-white";
      default:
        return "appearance-none rounded-none relative block border border-gray-300 bg-[#FAFAFF] focus:outline-none focus:ring-indigo-300 focus:border-indigo-300 focus:z-10";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "px-2 py-1 text-sm";
      case "lg":
        return "px-4 py-3 text-lg";
      default:
        return "px-3 py-2 text-sm";
    }
  };

  const baseClasses = `
    input
    w-full
    placeholder-gray-500
    text-gray-900
    disabled:bg-gray-100
    disabled:text-gray-500
    disabled:cursor-not-allowed
     focus:outline-none 
    transition-colors
    duration-200
    ${getVariantClasses()}
    ${getSizeClasses()}
    ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
    ${disabled ? "opacity-50" : ""}
    ${leftIcon ? "pl-10" : ""}
    ${rightIcon || (type === "password" && showPasswordToggle) ? "pr-10" : ""}
    ${className}
  `
    .trim()
    .replace(/\s+/g, " ");

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className={`block text-sm font-medium mb-1 ${
            error ? "text-red-700" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="h-5 w-5 text-gray-400">{leftIcon}</div>
          </div>
        )}

        <input
          id={id}
          name={name}
          type={actualType}
          required={required}
          className={baseClasses}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          disabled={disabled}
          autoComplete={autoComplete}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
        />

        {type === "password" && showPasswordToggle && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            <div className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors">
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </div>
          </button>
        )}

        {rightIcon && !showPasswordToggle && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <div className="h-5 w-5 text-gray-400">{rightIcon}</div>
          </div>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default Input;
