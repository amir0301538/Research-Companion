import { useEffect, useRef, useState } from "react";
import { FeedbackContext } from "./FeedbackContext";
import Icon from "./Icon";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

export default function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function notify(message, type = "info") {
    const id = crypto.randomUUID();
    setToasts((items) => [...items, { id, message, type }]);
    timers.current.push(
      setTimeout(
        () => setToasts((items) => items.filter((item) => item.id !== id)),
        5000,
      ),
    );
  }
  function explain(title, message, onConfirm) {
    setModal({ title, message, onConfirm });
  }
  return (
    <FeedbackContext.Provider value={{ notify, explain }}>
      {children}
      <div className="rc-toast-host" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`rc-toast ${toast.type}`}>
            <Icon name={toast.type === "error" ? "error" : "info"} />
            <p>{toast.message}</p>
            <button
              aria-label="Dismiss notification"
              onClick={() =>
                setToasts((items) =>
                  items.filter((item) => item.id !== toast.id),
                )
              }
            >
              <Icon name="close" />
            </button>
          </div>
        ))}
      </div>
      {modal && (
        <Modal
          title={modal.title}
          onClose={() => setModal(null)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setModal(null)}>
                Close
              </Button>
              {modal.onConfirm && (
                <Button
                  onClick={() => {
                    modal.onConfirm();
                    setModal(null);
                  }}
                >
                  Confirm
                </Button>
              )}
            </>
          }
        >
          <p>{modal.message}</p>
        </Modal>
      )}
    </FeedbackContext.Provider>
  );
}
