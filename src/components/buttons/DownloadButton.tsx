import type { ButtonHTMLAttributes, ReactNode } from "react";

interface DownloadButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

function DownloadButton({
  children = "Download",
  className = "",
  ...props
}: DownloadButtonProps) {
  
  return (
    <button
      className={`
        btn btn-warning
        btn-sm
        focus:border-warning
        focus:ring-2
        focus:ring-warning
        focus:outline-none
        ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default DownloadButton;