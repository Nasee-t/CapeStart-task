import TaskItem from "./TaskItem";

export default function TaskList({ tasks, currentTime, onDelete, onStop, onResume }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          currentTime={currentTime}
          onDelete={onDelete}
          onStop={onStop}
          onResume={onResume}
        />
      ))}
    </ul>
  );
}
