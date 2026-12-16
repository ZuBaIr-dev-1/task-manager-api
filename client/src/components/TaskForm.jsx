import { useState } from "react";
function TaskForm({ addTask }) {
  const [task, setTask] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent empty tasks and spaces
    if (!task.trim()) {
      alert("Please enter a task");
      return;
    }

    addTask(task.trim());
    setTask("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
