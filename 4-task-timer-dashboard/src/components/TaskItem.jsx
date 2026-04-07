import React from "react";

function TaskItem({
  task,
  currentTime,
  onDelete,
  onStop,
  onResume,
}) {
  let remainingSeconds;

  if (task.isPaused) {
    remainingSeconds = Math.floor(task.remaining / 1000);
  } else {
    const remainingMs = task.endTime - currentTime;
    remainingSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  }

  console.log(task.id);
  
  const isFinished = remainingSeconds === 0;

  return (
    <li>
      <strong>{task.name}</strong> — {remainingSeconds}s

      {isFinished && <span> ✅ Done</span>}

      {!isFinished && (
        task.isPaused ? (
          <button onClick={() => onResume(task.id)}>
            Resume
          </button>
        ) : (
          <button onClick={() => onStop(task.id)}>
            Stop
          </button>
        )
      )}

      <button onClick={() => onDelete(task)}>
        Delete
      </button>
    </li>
  );
}

export default React.memo(TaskItem);