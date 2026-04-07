import { createPortal } from "react-dom";

export default function Modal({ children, open }) {
  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop">
      <div className="modal">{children}</div>
    </div>,
    document.getElementById("modal-root"),
  );
}