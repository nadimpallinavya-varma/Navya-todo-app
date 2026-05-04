import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>TODO App</h1>

        <p className="subtitle">
          Organize your daily tasks
        </p>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter your task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Add
          </button>
        </div>

        <ul>
          {tasks.map((item, index) => (
            <li key={index} className="task-card">

              <span
                onClick={() => toggleComplete(index)}
                className={item.completed ? "completed" : ""}
              >
                {item.text}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>

            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;