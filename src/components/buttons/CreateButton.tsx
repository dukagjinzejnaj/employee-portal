import React from "react";

interface CreateButtonProps {
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
}

function CreateButton({
  onClick,
  children = "Create",
  className = ""
}: CreateButtonProps) {

  return (
    <button
      type="button"
      onClick={onClick}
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

export default CreateButton;