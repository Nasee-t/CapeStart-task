import { useEffect, useState, useReducer, useRef, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FinishedModal from "./components/FinishedModal";
import ConfirmModal from "./components/ConfirmModal";
import { tasksReducer, initialState } from "./store/tasksReducer";
import "./App.css";

export default function App() {
  const [state, dispatch] = useReducer(
    tasksReducer,
    initialState,
    (initial) => {
      try {
        const stored = JSON.parse(localStorage.getItem("tasks"));
        return {
          ...initial,
          tasks: Array.isArray(stored) ? stored : [],
        };
      } catch {
        return initial;
      }
    },
  );

  const modalRef = useRef();
  const [taskToDelete, setTaskToDelete] = useState(null);
  const prevRemainingRef = useRef({});
  const hasActiveTasks = state.tasks.some((task) => {
    if (task.isPaused) return false;
    return task.endTime > Date.now();
  });

  useEffect(() => {
    if (!hasActiveTasks) return;

    const interval = setInterval(() => {
      dispatch({ type: "TICK", now: Date.now() });
    }, 1000);

    return () => clearInterval(interval);
  }, [hasActiveTasks]);

  // set to local
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  // modal open
  useEffect(() => {
    state.tasks.forEach((task) => {
      if (task.isPaused) return;

      const prevRemaining = prevRemainingRef.current[task.id];
      const currentRemaining = task.endTime - state.currentTime;

      if (prevRemaining > 0 && currentRemaining <= 0) {
        modalRef.current.show(`Task "${task.name}" is finished!`);
      }

      prevRemainingRef.current[task.id] = currentRemaining;
    });
  }, [state.tasks, state.currentTime]);

  function handleAddTask(taskData) {
    const newTask = {
      id: crypto.randomUUID(),
      name: taskData.name,
      endTime: Date.now() + taskData.duration * 1000,
      isPaused: false,
      remaining: null,
    };

    dispatch({ type: "ADD_TASK", task: newTask });
  }

  const handleStop = useCallback((id) => {
    dispatch({ type: "STOP_TASK", id, now: Date.now() });
  }, []);

  const handleResume = useCallback((id) => {
    dispatch({ type: "RESUME_TASK", id, now: Date.now() });
  }, []);

  const handleRequestDelete = (task) => {
    setTaskToDelete(task);
  };

  const confirmDelete = () => {
    dispatch({ type: "DELETE_TASK", id: taskToDelete.id });
    setTaskToDelete(null);
  };

  const cancelDelete = () => {
    setTaskToDelete(null);
  };

  return (
    <div className="app">
      <FinishedModal ref={modalRef} />

      <ConfirmModal
        open={taskToDelete !== null}
        task={taskToDelete}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <h1>Timer Dashboard</h1>

      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={state.tasks}
        currentTime={state.currentTime}
        onDelete={handleRequestDelete}
        onStop={handleStop}
        onResume={handleResume}
      />
    </div>
  );
}
