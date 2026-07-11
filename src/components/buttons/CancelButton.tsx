import React from "react";

interface CancelButtonProps {
  onClick: () => void;
  children?: React.ReactNode;
}

function CancelButton({
  onClick,
  children = "Cancel"
}: CancelButtonProps) {

  return (
    <button
      type="button"
      onClick={onClick}
      className="
        btn
        btn-neutral
        focus:border-neutral
        focus:ring-2
        focus:ring-neutral
        focus:outline-none
      "
    >
      {children}
    </button>
  );
}

export default CancelButton;