import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import AuthService from "../services/AuthService";

function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "admin@spsgroup.com.br",
    password: "1234",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (AuthService.isAuthenticated()) {
    return <Navigate to="/users" replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await AuthService.signIn(form);
      navigate("/users");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Nao foi possivel fazer login."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <main className="auth-panel">
        <p className="eyebrow">SPS</p>
        <h1>Entrar no sistema</h1>
        <p className="muted">Acesse com o usuario administrador cadastrado.</p>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            E-mail
            <input
              autoComplete="email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={form.email}
            />
          </label>

          <label>
            Senha
            <input
              autoComplete="current-password"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </label>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default SignIn;
