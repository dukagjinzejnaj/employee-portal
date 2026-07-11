import React from "react";

interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  htmlFor: string;
  error?: string;
}

function FormTextarea({
  error,
  label,
  id,
  htmlFor,
  className = "",
  ...props
}: FormTextareaProps) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        <span className="label-text text-base-100">
          {label}
        </span>
      </label>

      <textarea
        {...props}
        id={id}
        className={`
          textarea
          w-full
          bg-slate-500
          text-slate-200
          text-sm
          ${error ? "textarea-error" : ""}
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

export default FormTextarea;