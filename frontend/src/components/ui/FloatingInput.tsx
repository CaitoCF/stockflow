import type { InputHTMLAttributes } from 'react';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export const FloatingInput = ({
    id,
    label,
    className = '',
    ...props
}: FloatingInputProps) => {
    return (
        <div className="relative w-full">
            <input
                {...props}
                id={id}
                placeholder=" "
                className={`peer h-14 w-full rounded-lg border border-gray-300 bg-white px-4 pt-4 text-sm outline-none transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 ${className}`}
            />

            <label
                htmlFor={id}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 bg-white px-1 text-sm text-gray-400 transition-all peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:text-xs"
            >
                {label}
            </label>
        </div>
    );
};