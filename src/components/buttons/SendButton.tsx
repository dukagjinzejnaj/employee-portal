import React from "react";

interface SendButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

function SendButton({
  children,
  type = "button",
  className = "",
  disabled = false
}: SendButtonProps) {

  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        btn
        btn-accent
        focus:border-accent
        focus:ring-2
        focus:ring-accent
        focus:outline-none
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default SendButton;