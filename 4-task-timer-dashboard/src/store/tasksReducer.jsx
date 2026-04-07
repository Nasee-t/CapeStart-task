export const initialState = {
  tasks: [],
  currentTime: Date.now(),
};

export function tasksReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.task] };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.id),
      };

    case "TICK":
      return {
        ...state,
        currentTime: action.now,
      };

    case "STOP_TASK": {
      const now = action.now;

      return {
        ...state,
        tasks: state.tasks.map((task) => {
          if (task.id !== action.id) return task;

          const remaining = Math.max(0, task.endTime - now);

          return {
            ...task,
            endTime: null,
            remaining,
            isPaused: true,
          };
        }),
      };
    }

    case "RESUME_TASK": {
      const now = action.now;

      return {
        ...state,
        tasks: state.tasks.map((task) => {
          if (task.id !== action.id) return task;

          return {
            ...task,
            endTime: now + task.remaining,
            remaining: null,
            isPaused: false,
          };
        }),
      };
    }

    default:
      return state;
  }
}