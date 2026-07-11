import React from "react";

interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  htmlFor: string;
  error?: string;
  autoComplete?: string;
}

function FormInput({
  error,
  label,
  id,
  htmlFor,
  autoComplete,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        <span className="label-text text-base-100">
          {label}
        </span>
      </label>
      
      <input
        {...props}
        id={id}
        autoComplete={autoComplete}
        className={`
          input
          input-bordered
          w-full
          bg-slate-500
          text-slate-200
          text-sm
          ${error ? "input-error" : ""}
          ${className}
        `}
      />

      {error && (
        <p className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormInput;