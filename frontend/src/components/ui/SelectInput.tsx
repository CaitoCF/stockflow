import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectInputProps {
  id: string;
  value: string | number;
  options: SelectOption[];
  onValueChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export const SelectInput = ({
  id,
  value,
  options,
  onValueChange,
  placeholder = "Selecione uma opção",
  required = false,
  disabled = false,
  className = "",
}: SelectInputProps) => {
  return (
    <div className="relative w-full">
      <select
        id={id}
        value={value}
        required={required}
        disabled={disabled}
        onChange={(event) => onValueChange(event.target.value)}
        className={`h-12 w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 ${value === "" ? "text-gray-400" : "text-gray-700"} ${className}`}
      >
        <option value="" disabled={required}>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
};
