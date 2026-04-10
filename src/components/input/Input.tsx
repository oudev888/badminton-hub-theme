import React, { useState } from "react";
import { Input as ShadcnInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EyeIcon, EyeSlashIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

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
    switch (variant) {
      case "rounded":
        return "rounded-lg bg-[#FAFAFF]";
      case "outlined":
        return "rounded-md border-2 bg-[#FAFAFF]";
      case "filled":
        return "rounded-md bg-[#FAFAFF] focus:bg-white";
      default:
        return "rounded-none bg-[#FAFAFF]";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "h-8 px-2 py-1 text-sm";
      case "lg":
        return "h-11 px-4 py-3 text-lg";
      default:
        return "h-9 px-3 py-2";
    }
  };

  return (
    <div className="w-full">
      {label && (
        <Label htmlFor={id} className={cn("mb-1", error && "text-red-700")}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="h-5 w-5 text-gray-400">{leftIcon}</div>
          </div>
        )}

        <ShadcnInput
          id={id}
          name={name}
          type={actualType}
          required={required}
          className={cn(
            getVariantClasses(),
            getSizeClasses(),
            error &&
              "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20 aria-invalid:ring-red-500/20 aria-invalid:border-red-500",
            leftIcon && "pl-10",
            (rightIcon || (type === "password" && showPasswordToggle)) &&
              "pr-10",
            className,
          )}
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
          aria-invalid={error ? true : undefined}
        />

        {type === "password" && showPasswordToggle && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={togglePasswordVisibility}
            tabIndex={-1}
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
