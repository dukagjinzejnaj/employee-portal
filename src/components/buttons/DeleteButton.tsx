import React from "react";

interface DeleteButtonProps {
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
}

function DeleteButton({
  onClick,
  children = "Delete",
  className = ""
}: DeleteButtonProps) {

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        btn
        btn-error
        focus:border-error
        focus:ring-2
        focus:ring-error
        focus:outline-none
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default DeleteButton;