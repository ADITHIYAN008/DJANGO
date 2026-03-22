import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "40px 16px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    maxWidth: "560px",
    margin: "0 auto",
    padding: "32px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "600",
    color: "#111",
  },
  logoutBtn: {
    padding: "6px 14px",
    backgroundColor: "transparent",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "13px",
    cursor: "pointer",
    color: "#555",
  },
  form: {
    display: "flex",
    gap: "8px",
    marginBottom: "24px",
  },
  input: {
    flex: 1,
    padding: "10px 12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  },
  addBtn: {
    padding: "10px 18px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  todoText: {
    flex: 1,
    fontSize: "14px",
    color: "#111",
  },
  todoTextDone: {
    flex: 1,
    fontSize: "14px",
    color: "#aaa",
    textDecoration: "line-through",
  },
  editInput: {
    flex: 1,
    padding: "6px 10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
  },
  editBtn: {
    padding: "5px 12px",
    backgroundColor: "transparent",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "12px",
    cursor: "pointer",
    color: "#555",
  },
  saveBtn: {
    padding: "5px 12px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "12px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "5px 12px",
    backgroundColor: "transparent",
    border: "1px solid #ffcccc",
    borderRadius: "6px",
    fontSize: "12px",
    cursor: "pointer",
    color: "#e05252",
  },
  empty: {
    textAlign: "center",
    color: "#aaa",
    fontSize: "14px",
    padding: "32px 0",
  },
};

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const nav = useNavigate();

  const load = () => api.get("/todos/").then((r) => setTodos(r.data));

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api.post("/todos/", { title });
    setTitle("");
    load();
  };

  const toggle = async (todo) => {
    await api.patch(`/todos/${todo.id}/`, { completed: !todo.completed });
    load();
  };

  const remove = async (id) => {
    await api.delete(`/todos/${id}/`);
    load();
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;
    await api.patch(`/todos/${id}/`, { title: editTitle });
    setEditId(null);
    load();
  };

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
  };

  const pending = todos.filter((t) => !t.completed).length;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>My Todos</h2>
            <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#aaa" }}>
              {pending} task{pending !== 1 ? "s" : ""} remaining
            </p>
          </div>
          <button style={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>

        <form style={styles.form} onSubmit={add}>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
          />
          <button style={styles.addBtn} type="submit">
            Add
          </button>
        </form>

        {todos.length === 0 && (
          <p style={styles.empty}>No todos yet. Add one above!</p>
        )}

        {todos.map((t) => (
          <div key={t.id} style={styles.todoItem}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggle(t)}
            />
            {editId === t.id ? (
              <>
                <input
                  style={styles.editInput}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(t.id)}
                  autoFocus
                />
                <button style={styles.saveBtn} onClick={() => saveEdit(t.id)}>
                  Save
                </button>
                <button style={styles.editBtn} onClick={() => setEditId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  style={t.completed ? styles.todoTextDone : styles.todoText}
                >
                  {t.title}
                </span>
                <button
                  style={styles.editBtn}
                  onClick={() => {
                    setEditId(t.id);
                    setEditTitle(t.title);
                  }}
                >
                  Edit
                </button>
                <button style={styles.deleteBtn} onClick={() => remove(t.id)}>
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
