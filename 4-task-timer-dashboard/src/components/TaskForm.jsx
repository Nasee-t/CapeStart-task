import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !duration) return;

    onAddTask({
      name,
      duration: Number(duration),
    });

    setName("");
    setDuration("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Duration (seconds)"
        value={duration}
        onChange={e => setDuration(e.target.value)}
      />
      <button>Add Task</button>
    </form>
  );
}