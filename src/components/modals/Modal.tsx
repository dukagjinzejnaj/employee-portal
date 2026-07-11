import { useEffect, useState } from "react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function Modal({ open, title, onClose, children }: ModalProps) {
  const [visible, setVisible] = useState(open);
  const [animate, setAnimate] = useState(false);

  // If the modal is open it wil be animated within 1 millisecond and if the modal is closed within 3 milliseconds
  useEffect(() => {
    if (open) {
      setVisible(true);

      const timer = setTimeout(() => {
        setAnimate(true);
      }, 100);

      return () => clearTimeout(timer);
    } else {
      setAnimate(false);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [open]);

  // If the modal is visible the property modal-open will be added in the html and body class
  useEffect(() => {
    if (visible) {
      document.documentElement.classList.add("modal-open");
      document.body.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    }
    
    // If the modal is no longer visible the property modal-open will be removed from the html and body class
    return () => {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`overlay modal fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${
        animate ? "bg-black/50 opacity-100" : "bg-black/0 opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal-dialog w-full max-w-2xl transition-all duration-300 ease-out ${
          animate
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="modal-content bg-slate-300">
          
          {/* Header */}
          <div className="modal-header relative">
            <h2 className="modal-title text-slate-950">{title}</h2>

            <button
              type="button"
              className="btn btn-text btn-circle btn-sm absolute end-3 top-3"
              onClick={onClose}
              aria-label="Close"
            >
              <span className="icon-[tabler--x] size-4" />
            </button>
          </div>

          {/* Body */}
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default Modal;