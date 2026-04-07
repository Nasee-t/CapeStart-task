import { useImperativeHandle, useState, forwardRef } from "react";
import Modal from "./Modal";

const FinishedModal = forwardRef(function FinishedModal(_, ref) {
  const [message, setMessage] = useState(null);

  useImperativeHandle(ref, () => ({
    show(msg) {
      setMessage(msg);
    },
    close() {
      setMessage(null);
    },
  }));

  return (
    <Modal open={message !== null}>
      <h2>⏰ Timer Done</h2>
      <p>{message}</p>
      <button onClick={() => setMessage(null)}>Close</button>
    </Modal>
  );
});

export default FinishedModal;