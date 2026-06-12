import { useEffect, useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Logo from "./components/Logo";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("medicare_token"));
  const [view, setView] = useState("logo");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      fetchProfile();
    }
  }, [token]);

  const apiFetch = async (path, options = {}) => {
    const headers = { "Content-Type": "application/json" };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Server error");
    }

    return data;
  };

  const fetchProfile = async () => {
    try {
      const data = await apiFetch("/user/me");
      setUser(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogin = async (payload) => {
    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      localStorage.setItem("medicare_token", data.token);
      setToken(data.token);
      setView("dashboard");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegister = async (payload) => {
    try {
      await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setView("login");
      setError("Registration successful. Please sign in.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("medicare_token");
    setToken(null);
    setUser(null);
  };

  if (!token) {
    return (
      <div className="auth-shell">
        <div className="auth-card">
            {view === "logo" ? (
              <Logo onContinue={() => setView("login")} />
            ) : (
              <> 
                <h1>MediCare Reminder</h1>
                <div className="view-toggle">
                  <button className={view === "login" ? "active" : ""} onClick={() => setView("login")}>Login</button>
                  <button className={view === "register" ? "active" : ""} onClick={() => setView("register")}>Register</button>
                </div>
                {error && <div className="error-message">{error}</div>}
                {view === "login" ? <Login onLogin={handleLogin} /> : <Register onRegister={handleRegister} />}
              </>
            )}
        </div>
      </div>
    );
  }

  if (token && !user) {
    return <div className="auth-shell"><div className="auth-card"><p>Loading your profile…</p></div></div>;
  }

  return (
    <Dashboard
      token={token}
      user={user}
      onLogout={handleLogout}
      refreshProfile={fetchProfile}
      apiUrl={API_URL}
    />
  );
}

export default App;
