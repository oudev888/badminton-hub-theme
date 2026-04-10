import React from "react";
import { Checkbox as ShadcnCheckbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface CheckboxProps {
  id?: string;
  name?: string;
  label: React.ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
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
  const getSizeClasses = () => {
    switch (size) {
      case "xs":
        return "size-3";
      case "sm":
        return "size-3.5";
      case "lg":
        return "size-5";
      case "md":
      default:
        return "size-4";
    }
  };

  return (
    <div className={cn("w-auto", className)}>
      <div className="relative flex items-start">
        <div className="flex h-5 items-center">
          <ShadcnCheckbox
            id={id}
            name={name}
            defaultChecked={defaultChecked}
            checked={checked}
            onCheckedChange={onChange}
            disabled={disabled}
            required={required}
            className={cn(
              getSizeClasses(),
              "data-[state=checked]:bg-[#584CF4] data-[state=checked]:border-[#584CF4]",
              error && "border-red-500 aria-invalid:border-red-500",
            )}
            aria-invalid={error ? true : undefined}
          />
        </div>
        <div className="ml-3 text-base">
          <Label
            htmlFor={id}
            className={cn(
              "font-normal cursor-pointer",
              error ? "text-red-700" : "text-gray-700",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </Label>
          {helperText && !error && (
            <p className="text-sm text-gray-500 mt-0.5">{helperText}</p>
          )}
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-600 pl-7">{error}</p>}
    </div>
  );
};

export default Checkbox;
