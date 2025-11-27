import { useState, useEffect } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [category, setCategory] = useState("Work");
  const [color, setColor] = useState("#ffffff");
  const [filter, setFilter] = useState("All"); // "All" = show everything


  const categories = ["Work", "School", "Personal"];
  const colors = ["#ffffff", "#ffebee", "#e8f5e9", "#e3f2fd"];

  // Load tasks once on mount
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed);
      } catch (err) {
        console.error("Failed to parse tasks:", err);
      }
    }
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    if (tasks.length) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  // Add a new task
  function addTask(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      category,
      color,
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setCategory("Work");
    setColor("#ffffff");
  }

  // Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // Start editing a task
  function startEdit(task) {
    setEditingId(task.id);
    setEditingText(task.text);
  }

  // Save edited task
  function saveEdit(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editingText } : t)));
    setEditingId(null);
    setEditingText("");
  }

  // Toggle Completed
  const toggleCompleted = (id) => {
    setTasks(
      tasks.map((t) => {
        if (t.id === id) {
          return { ...t, completed: !t.completed };
        }
        return t;
      })
    );
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        background: "#f4f4f4",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>To-Do App</h1>

      {/* Input Form */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        {/* Category Selector */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Color Selector */}
        <div style={{ display: "flex", gap: "5px", marginBottom: "10px" }}>
          {colors.map((c) => (
            <div
              key={c}
              onClick={() => setColor(c)}
              style={{
                width: "30px",
                height: "30px",
                background: c,
                border: c === color ? "2px solid black" : "1px solid #ccc",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            ></div>
          ))}
        </div>

        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </form>

      <div style={{ margin: "15px 0", display: "flex", gap: "10px", justifyContent: "center" }}>
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: filter === c ? "2px solid #007bff" : "1px solid #ccc",
              background: filter === c ? "#007bff" : "#f4f4f4",
              color: filter === c ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {c}
          </button>
        ))}
      </div>


      {/* Task List */}
      <ul style={{ marginTop: "20px", padding: 0, listStyle: "none" }}>
        {tasks.filter((t) => filter === "All" || t.category === filter).map((t) => (
          <li
            key={t.id}
            style={{
              background: t.color,
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 3px 5px rgba(0,0,0,0.1)",
            }}
          >
            {/* If editing */}
            {editingId === t.id ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                style={{
                  padding: "8px",
                  border: "1px solid #aaa",
                  borderRadius: "4px",
                  width: "70%",
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: t.completed ? "line-through" : "none",
                }}
              >
                <span>{t.text}</span>
                <small style={{ color: "#555" }}>{t.category}</small>
              </div>
            )}

            <div style={{ display: "flex", gap: "8px" }}>
              {editingId === t.id ? (
                <button
                  onClick={() => saveEdit(t.id)}
                  style={{
                    background: "#28a745",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                  }}
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(t)}
                  style={{
                    background: "#007bff",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                  }}
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => deleteTask(t.id)}
                style={{
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "4px",
                }}
              >
                Delete
              </button>

              <button
                onClick={() => toggleCompleted(t.id)}
                style={{
                  background: t.completed ? "#28a745" : "#6c757d",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "4px",
                }}
              >
                {t.completed ? "Done" : "Complete"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
