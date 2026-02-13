import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
    className,
    label,
    error,
    fullWidth = true,
    id,
    ...props
}) => {
    return (
        <div className={clsx("flex flex-col", fullWidth ? "w-full" : "w-auto")}>
            {label && (
                <label htmlFor={id} className="mb-1 text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={twMerge(
                    clsx(
                        "rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500",
                        error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                        className
                    )
                )}
                {...props}
            />
            {error && <span className="mt-1 text-xs text-red-500">{error}</span>}
        </div>
    );
};

export default Input;
