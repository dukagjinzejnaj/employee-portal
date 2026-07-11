import React, { useState } from "react";

interface FormPasswordProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  htmlFor: string;
  error?: string;
  rightAddon?: React.ReactNode;
}

function FormPassword({
  error,
  label,
  id,
  htmlFor,
  rightAddon,
  className = "",
  ...props
}: FormPasswordProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        <span className="label-text text-base-100">{label}</span>
      </label>

      <div className="input flex items-center gap-2 bg-slate-500">
        <input
          {...props}
          id={id}
          type={showPassword ? "text" : "password"}
          className={`
            flex-1
            bg-slate-500
            text-slate-200
            text-sm
            ${error ? "input-error" : ""}
            ${className}
          `}
        />

        <button
          type="button"
          className="cursor-pointer"
          onClick={() => setShowPassword(!showPassword)}
          aria-label="Toggle password visibility"
        >
          {showPassword ? (
            <span className="icon-[tabler--eye-off] size-6" />
          ) : (
            <span className="icon-[tabler--eye] size-6" />
          )}
        </button>
      </div>

      {error && (
        <p className="text-error text-sm mt-1">{error}</p>
      )}
    </div>
  );
}

export default FormPassword;