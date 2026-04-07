import Modal from "./Modal";

export default function ConfirmModal({ open, onConfirm, onCancel, task }) {
  return (
    <Modal open={open}>
      <h2>Are you sure?</h2>
      <p>Delete "{task?.name}"?</p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={onConfirm}>Yes</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </Modal>
  );
}