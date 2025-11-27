import { useState } from "react";

export function Container() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add a task
  function addTask(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
    };

    setTasks([...tasks, newTask]);
    setTask(""); // clear the input
  }

  // Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h1>To-Do App</h1>

      {/* Input Form */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <button style={{ width: "100%", padding: "10px" }}>Add Task</button>
      </form>

      {/* Display Tasks */}
      <ul>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "8px 0",
            }}
          >
            {t.text}
            <button
              onClick={() => deleteTask(t.id)}
              style={{
                color: "white",
                background: "red",
                border: "none",
                padding: "5px 10px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
