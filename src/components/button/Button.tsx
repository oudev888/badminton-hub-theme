import React from "react";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  type = "button",
  onClick,
  disabled = false,
  isLoading = false,
  loadingText = "Loading...",
  children,
  variant = "primary",
  className = "",
  fullWidth = true,
}) => {
  const isDisabled = disabled || isLoading;

  // Base classes that apply in all states
  const baseClasses = `
    btn
    flex
    justify-center
    items-center
    py-2
    px-4
    font-semibold
    rounded-sm
    focus:outline-none
    focus:ring-2
    focus:ring-offset-2
    focus:ring-indigo-500
    transition-colors
    duration-200
  `;

  // Classes for different variants (when NOT disabled)
  const getVariantClasses = () => {
    switch (variant) {
      case "secondary":
        return "bg-white text-[#584CF4] hover:bg-gray-200 border border-gray-300";
      case "primary":
      default:
        return "border border-[#584CF4] bg-[#584CF4] text-white hover:bg-[#4A3FE7]";
    }
  };

  // Specific classes for the disabled state
  const disabledClasses =
    "!bg-gray-300 text-gray-500 border-gray-200 cursor-not-allowed";

  // Combine classes logically
  const combinedClasses = `
    ${baseClasses}
    ${fullWidth ? "w-full" : ""}
    ${isDisabled ? disabledClasses : getVariantClasses()}
    ${className}
  `
    .trim()
    .replace(/\s+/g, " ");

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={combinedClasses}
    >
      {isLoading ? (
        <>
          <span className="loading loading-spinner" />
          {loadingText && <span className="ml-2">{loadingText}</span>}
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
