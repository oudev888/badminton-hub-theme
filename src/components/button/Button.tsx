import React from "react";
import { Button as ShadcnButton } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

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

  // Map custom variants to shadcn variants
  const shadcnVariant = variant === "secondary" ? "outline" : "default";

  return (
    <ShadcnButton
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      variant={shadcnVariant}
      className={cn(
        fullWidth && "w-full",
        variant === "primary" &&
          "bg-[#584CF4] hover:bg-[#4A3FE7] border-[#584CF4]",
        variant === "secondary" &&
          "text-[#584CF4] border-gray-300 hover:bg-gray-100",
        className,
      )}
    >
      {isLoading ? (
        <>
          <Loader2 className="animate-spin" />
          {loadingText && <span>{loadingText}</span>}
        </>
      ) : (
        children
      )}
    </ShadcnButton>
  );
};

export default Button;
