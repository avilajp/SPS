import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import UserService from "../services/UserService";

const emptyForm = {
  name: "",
  email: "",
  type: "user",
  password: "",
};

function EditUser() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const isEditing = Boolean(userId);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadUser() {
      if (!isEditing) {
        return;
      }

      setLoading(true);
      setError("");

      try {
        const user = await UserService.get(userId);
        setForm({
          name: user.name,
          email: user.email,
          type: user.type,
          password: "",
        });
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Nao foi possivel carregar o usuario."
        );
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [isEditing, userId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (isEditing) {
        const payload = { ...form };

        if (!payload.password) {
          delete payload.password;
        }

        await UserService.update(userId, payload);
      } else {
        await UserService.create(form);
      }

      navigate("/users");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Nao foi possivel salvar o usuario."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <header className="topbar">
        <Link to="/users">Usuarios</Link>
      </header>

      <main className="content narrow">
        <div className="page-heading">
          <div>
            <p className="eyebrow">{isEditing ? "Editar" : "Cadastrar"}</p>
            <h1>{isEditing ? "Editar usuario" : "Novo usuario"}</h1>
          </div>
        </div>

        <section className="panel">
          {loading ? (
            <p className="muted">Carregando usuario...</p>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <label>
                Nome
                <input
                  name="name"
                  onChange={handleChange}
                  required
                  type="text"
                  value={form.name}
                />
              </label>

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
                Tipo
                <select name="type" onChange={handleChange} required value={form.type}>
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </label>

              <label>
                Senha
                <input
                  autoComplete="new-password"
                  name="password"
                  onChange={handleChange}
                  required={!isEditing}
                  type="password"
                  value={form.password}
                />
              </label>

              {isEditing && (
                <p className="hint">Deixe a senha em branco para manter a atual.</p>
              )}

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <Link className="secondary-link" to="/users">
                  Cancelar
                </Link>
                <button type="submit" disabled={saving}>
                  {saving ? "Salvando..." : "Salvar"}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

export default EditUser;
