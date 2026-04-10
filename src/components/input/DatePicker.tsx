import React, { useRef } from 'react';
import ReactDatePicker from 'react-datepicker';
import { getMonth, getYear } from 'date-fns';
import { Calendar } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  variant?: "default" | "rounded" | "outlined" | "filled";
  size?: "sm" | "md" | "lg";
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  dateFormat?: string;
  showYearDropdown?: boolean;
  showMonthDropdown?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  id,
  name,
  label,
  placeholder = "เลือกวันที่",
  value,
  onChange,
  disabled = false,
  required = false,
  className = "",
  variant = "default",
  size = "md",
  error,
  helperText,
  leftIcon,
  rightIcon,
  dateFormat = "dd/MM/yyyy",
  showYearDropdown = true,
  showMonthDropdown = true,
  minDate,
  maxDate,
}) => {
  const years = Array.from(
    { length: getYear(new Date()) - 1950 + 1 },
    (_, i) => 1950 + i,
  );

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const datePickerRef = useRef<ReactDatePicker>(null);

  const handleIconClick = () => {
    if (datePickerRef.current && !disabled) {
      datePickerRef.current.setOpen(true);
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case "rounded":
        return "rounded-lg bg-white border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20";
      case "outlined":
        return "rounded-md border-2 border-gray-300 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20";
      case "filled":
        return "rounded-md bg-gray-50 border border-gray-200 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20";
      default:
        return "border border-gray-200 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20";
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
        <Label htmlFor={id} className={cn("mb-2 block text-sm font-medium text-gray-700", error && "text-red-700")}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
            <div className="h-5 w-5 text-gray-400">{leftIcon}</div>
          </div>
        )}

        <ReactDatePicker
          ref={datePickerRef}
          id={id}
          name={name}
          selected={value}
          onChange={onChange}
          placeholderText={placeholder}
          dateFormat={dateFormat}
          showYearDropdown={showYearDropdown}
          showMonthDropdown={showMonthDropdown}
          dropdownMode="select"
          disabled={disabled}
          minDate={minDate}
          maxDate={maxDate}
          renderCustomHeader={({
            date,
            changeYear,
            changeMonth,
            decreaseMonth,
            increaseMonth,
            prevMonthButtonDisabled,
            nextMonthButtonDisabled,
          }) => (
            <div className="flex justify-center items-center gap-2 p-3 bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-100">
              <button
                type="button"
                onClick={decreaseMonth}
                disabled={prevMonthButtonDisabled}
                className="p-2 hover:bg-white hover:shadow-sm rounded-lg disabled:opacity-50 transition-all duration-200 text-gray-600 hover:text-purple-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <select
                value={getYear(date)}
                onChange={({ target: { value } }) =>
                  changeYear(Number.parseInt(value))
                }
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium bg-white hover:border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              >
                {years.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <select
                value={months[getMonth(date)]}
                onChange={({ target: { value } }) =>
                  changeMonth(months.indexOf(value))
                }
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium bg-white hover:border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              >
                {months.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={increaseMonth}
                disabled={nextMonthButtonDisabled}
                className="p-2 hover:bg-white hover:shadow-sm rounded-lg disabled:opacity-50 transition-all duration-200 text-gray-600 hover:text-purple-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
          className={cn(
            "w-full transition-all duration-200 outline-none",
            getVariantClasses(),
            getSizeClasses(),
            error &&
              "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            leftIcon && "pl-10",
            (rightIcon || !rightIcon) && "pr-12",
            disabled && "bg-gray-100 cursor-not-allowed opacity-60",
            "hover:border-purple-300",
            className
          )}
        />

        {/* Clickable calendar icon */}
        <button
          type="button"
          onClick={handleIconClick}
          disabled={disabled}
          className={cn(
            "absolute inset-y-0 right-0 pr-3 flex items-center transition-all duration-200",
            disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:scale-110"
          )}
        >
          <div className={cn(
            "h-5 w-5 transition-colors duration-200",
            disabled 
              ? "text-gray-300" 
              : "text-gray-400 hover:text-purple-500"
          )}>
            {rightIcon || <Calendar />}
          </div>
        </button>
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default DatePicker;