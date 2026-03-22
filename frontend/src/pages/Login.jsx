import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "380px",
  },
  title: {
    margin: "0 0 24px",
    fontSize: "22px",
    fontWeight: "600",
    color: "#111",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    marginBottom: "14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
    marginTop: "4px",
  },
  footer: {
    marginTop: "16px",
    fontSize: "13px",
    color: "#666",
    textAlign: "center",
  },
  link: {
    color: "#111",
    fontWeight: "500",
  },
};

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/login/", form);
      localStorage.setItem("token", data.access);
      nav("/");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={submit}>
          <input
            style={styles.input}
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {error && (
            <p style={{ color: "red", fontSize: "13px", margin: "0 0 10px" }}>
              {error}
            </p>
          )}
          <button style={styles.button} type="submit">
            Login
          </button>
        </form>
        <p style={styles.footer}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.link}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
