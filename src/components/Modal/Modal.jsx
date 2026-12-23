import classes from "./Modal.module.css";
import { createPortal } from "react-dom";

export const Modal = ({ title, children, isOpen, onClose }) => {
  
  
  if (!isOpen) return null;
  return createPortal(
    <div className={classes.modalOverlay}>
      <div
        className={classes.modal}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={classes.modal__close}
          aria-label="Закрыть"
          onClick={onClose}
        >
          ✕
        </button>

        <h3 className={classes.modal__title}>{title}</h3>

        <div className={classes.modal__divider}>
          <span></span>
          <i>★</i>
          <span></span>
        </div>

        <div className={classes.modal__content}>{children}</div>
      </div>
    </div>,
    document.body,
  );
};
