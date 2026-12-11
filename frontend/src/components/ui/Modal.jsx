import { useEffect, useRef, useId } from "react";
import { createPortal } from "react-dom";
import Icon from "../common/Icon";

export default function Modal({
  title,
  children,
  onClose,
  actions,
  className = "",
}) {
  const dialog = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const previous = document.activeElement;
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      previous?.focus();
    };
  }, []);
  return createPortal(
    <dialog
      ref={dialog}
      className={`rc-dialog ${className}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="rc-modal">
        <header className="rc-modal-head">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className="rc-modal-close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="rc-modal-body">{children}</div>
        {actions && <footer className="rc-modal-foot">{actions}</footer>}
      </section>
    </dialog>,
    document.body,
  );
}
