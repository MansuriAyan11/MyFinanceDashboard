import React, { useState } from "react";
// ✅ FIX: Use AuthContext instead of old auth service
import { useAuth } from "../../hooks/useAuth";

export default function LoginForm({ onLogin }) {
  const { loginUser } = useAuth(); // ✅ Use AuthContext
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // ✅ FIX: Use loginUser from AuthContext
      await loginUser(emailOrUsername, password);

      // If parent passed a callback, call it; otherwise you can navigate here
      if (onLogin) onLogin({ ok: true });

    } catch (err) {
      setError("Invalid username/email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-600">{error}</p>}

      <div>
        <label className="block mb-1">Username or Email</label>
        <input
          type="text"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Enter username or email"
          required
        />
      </div>

      <div>
        <label className="block mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
