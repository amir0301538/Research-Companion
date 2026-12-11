import { usePage } from "../../hooks/PageContext";
import Modal from "./Modal";

export default function SourceDialog({ id, title, children }) {
  const page = usePage();
  if (page.dialog !== id) return null;
  return (
    <Modal title={title} onClose={page.closeDialog}>
      {children}
    </Modal>
  );
}
