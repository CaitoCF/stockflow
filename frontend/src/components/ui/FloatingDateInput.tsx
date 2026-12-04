import type { InputHTMLAttributes, ChangeEventHandler } from 'react';

interface FloatingDateInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
    id: string;
    label: string;
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
}

export const FloatingDateInput = ({
    id,
    label,
    value,
    onChange,
    className = '',
    ...props
}: FloatingDateInputProps) => {
    return (
        <div className="relative w-full">
            <input
                {...props}
                id={id}
                type="date"
                value={value}
                onChange={onChange}
                className={`peer h-14 w-full rounded-lg border border-gray-300 bg-white px-4 pt-3 text-sm text-gray-700 outline-none transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 ${className}`}
            />

            <label
                htmlFor={id}
                className="pointer-events-none absolute left-4 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-400 transition-colors peer-focus:text-blue-600"
            >
                {label}
            </label>
        </div>
    );
};