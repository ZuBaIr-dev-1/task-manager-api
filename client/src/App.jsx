import { useState, useEffect } from "react";
import TaskHeader from "./components/Taskheader.jsx";
import TaskForm from "./components/TaskForm";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState([]);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [userName, setUserName] = useState(
    localStorage.getItem("userName") || "",
  );
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  useEffect(() => {
    const fetchTasks = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(API_URL + "/api/tasks", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        setTasks(
          data.data.tasks.map((task) => ({
            id: task._id,
            text: task.title,
            completed: task.completed,
          })),
        );
      } catch (error) {
        console.error("Error fetching tasks:", error);
        setError("⚠Unable to load tasks. Please check your server connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [token]);
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL + "/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: registerEmail,
          password: registerPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert("Registration successful! Please login.");

      setName("");
      setRegisterEmail("");
      setRegisterPassword("");
    } catch (error) {
      alert(error.message);
    }
  };
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL + "/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      localStorage.setItem("userName", data.user.name);
      setUserName(data.user.name);

      alert("Login successful!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL + "/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      alert(data.message);
      setShowForgotPassword(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const token = params.get("token");

      const response = await fetch(
        `${API_URL}/api/auth/reset-password/${token}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ password: newPassword }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed");
      }

      alert("Password reset successful! Please log in.");
      setNewPassword("");
      setConfirmPassword("");
      window.history.replaceState({}, "", "/");
    } catch (error) {
      alert(error.message);
    }
  };
  const startEdit = (task) => {
    setEditingTaskId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = async (taskId) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: editingText.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update task");
      }

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, text: data.data.task.title } : task,
        ),
      );

      setEditingTaskId(null);
      setEditingText("");
    } catch (error) {
      alert(error.message);
    }
  };

  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditingText("");
  };
  const addTask = async (taskText) => {
    try {
      const response = await fetch(API_URL + "/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: taskText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create task");
      }

      const newTask = {
        id: data.task._id,
        text: data.task.title,
        completed: data.task.completed,
      };

      setTasks((previousTasks) => [...previousTasks, newTask]);
    } catch (error) {
      console.error("Error adding task:", error);
      alert(error.message);
    }
  };

  //mark a task as completed or incomplete
  const toggleTask = async (id) => {
    try {
      // Find the task that the user clicked
      const selectedTask = tasks.find((task) => task.id === id);

      // Send the opposite completed value to the backend
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: !selectedTask.completed,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task");
      }

      // Update React state using the backend response
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id
            ? {
                ...task,
                completed: data.data.task.completed,
              }
            : task,
        ),
      );
    } catch (error) {
      console.error("Error updating task:", error);
      alert(error.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      // Remove the task from React state after backend confirms deletion
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id),
      );
    } catch (error) {
      console.error("Error deleting task:", error);
      alert(error.message);
    }
  };

  const clearCompleted = async () => {
    const completedTasks = tasks.filter((task) => task.completed);

    try {
      await Promise.all(
        completedTasks.map((task) =>
          fetch(`${API_URL}/api/tasks/${task.id}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }).then((response) => {
            if (!response.ok)
              throw new Error("Unable to clear completed tasks");
          }),
        ),
      );

      setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <TaskHeader />
      {new URLSearchParams(window.location.search).has("token") && (
        <form className="auth-container" onSubmit={handleResetPassword}>
          <h2>Reset Password</h2>

          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={8}
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={8}
          />

          <button type="submit">Reset Password</button>
        </form>
      )}
      {!token && showRegister && (
        <form className="auth-container" onSubmit={handleRegister}>
          <h2>Register</h2>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={registerEmail}
            onChange={(e) => setRegisterEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Create a password"
            value={registerPassword}
            onChange={(e) => setRegisterPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>
          <p>
            Already have an account?{" "}
            <button type="button" onClick={() => setShowRegister(false)}>
              Login
            </button>
          </p>
        </form>
      )}
      {!token && !showRegister && (
        <form className="auth-container" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
          <p>
            Don't have an account?{" "}
            <button type="button" onClick={() => setShowRegister(true)}>
              Register
            </button>
          </p>
          <p className="forgot-link">
            <button type="button" onClick={() => setShowForgotPassword(true)}>
              Forgot Password?
            </button>
          </p>
        </form>
      )}
      {showForgotPassword && (
        <form className="auth-container" onSubmit={handleForgotPassword}>
          <h2>Forgot Password</h2>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Send Reset Link</button>
          <button type="button" onClick={() => setShowForgotPassword(false)}>
            Back to Login
          </button>
        </form>
      )}

      {token && (
        <div className="header-actions">
          <span>Welcome, {userName}</span>
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("userName");
              setToken("");
              setUserName("");
              setTasks([]);
            }}
          >
            Logout
          </button>
        </div>
      )}

      {token && <TaskForm addTask={addTask} />}

      {token && (
        <div className="task-filters">
          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active-filter" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      )}

      {token && (
        <button className="clear-completed-btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      )}
      {token && (
        <p className="task-counter">
          {tasks.filter((task) => !task.completed).length} tasks remaining
        </p>
      )}
      {loading ? (
        <p>Loading tasks...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : token && tasks.length === 0 ? (
        <p className="empty-message">No tasks yet. Add your first task!</p>
      ) : (
        <ul>
          {filteredTasks.map((task) => (
            <li className="task-item" key={task.id}>
              {editingTaskId === task.id ? (
                <div className="edit-task-form">
                  <input
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(task.id)}>Save</button>
                  <button onClick={cancelEdit}>Cancel</button>
                </div>
              ) : (
                <>
                  <span
                    className="task-text"
                    style={{
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.text}
                  </span>

                  <div className="task-actions">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <button
                      className="edit-btn"
                      onClick={() => startEdit(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
