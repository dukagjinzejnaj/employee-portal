import React from "react";

interface Option {
  value: string;
  label: string;
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  htmlFor: string;
  options: Option[];
  error?: string;
}

function FormSelect({
  label,
  id,
  htmlFor,
  options,
  error,
  className = "",
  ...props
}: FormSelectProps) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        <span className="label-text text-base-100">
          {label}
        </span>
      </label>

      <select
        {...props}
        id={id}
        className={`
          select
          w-full
          bg-slate-500
          text-slate-200
          text-sm
          focus:border-accent
          focus:ring-2
          focus:ring-accent
          focus:outline-none
          ${error ? "select-error" : ""}
          ${className}
        `}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormSelect;