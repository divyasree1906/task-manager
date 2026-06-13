import { useState } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const login = () => {
    if (email && password) {
      setLoggedIn(true);
    }
  };

  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([
        ...tasks,
        {
          text: task,
          completed: false,
        },
      ]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed =
      !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const editTask = (index) => {
    setTask(tasks[index].text);
    setEditIndex(index);
  };

  if (!loggedIn) {
    return (
      <div className="container mt-5">
        <div className="card p-4 shadow">
          <h2 className="text-center mb-4">Login</h2>

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            className="btn btn-primary"
            onClick={login}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h1 className="text-center mb-4">
          Task Management Application
        </h1>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter task"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
          />

          <button
            className="btn btn-primary"
            onClick={addTask}
          >
            {editIndex !== null
              ? "Update Task"
              : "Add Task"}
          </button>
        </div>

        <ul className="list-group">
          {tasks.map((t, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span
                style={{
                  textDecoration: t.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {t.text}
              </span>

              <div>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() =>
                    toggleComplete(index)
                  }
                >
                  {t.completed
                    ? "Undo"
                    : "Complete"}
                </button>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editTask(index)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    deleteTask(index)
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;