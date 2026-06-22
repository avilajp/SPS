import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthService from "../services/AuthService";
import UserService from "../services/UserService";

function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const data = await UserService.list();
      setUsers(data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Nao foi possivel listar usuarios."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleDelete(user) {
    const confirmDelete = window.confirm(
      `Deseja excluir o usuario ${user.name}?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await UserService.delete(user.id);
      setUsers((currentUsers) =>
        currentUsers.filter((currentUser) => currentUser.id !== user.id)
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Nao foi possivel excluir o usuario."
      );
    }
  }

  function handleSignOut() {
    AuthService.signOut();
    navigate("/sign-in");
  }

  return (
    <div className="page">
      <header className="topbar">
        <Link to="/">SPS</Link>
        <button type="button" className="secondary-button" onClick={handleSignOut}>
          Sair
        </button>
      </header>

      <main className="content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Usuarios</p>
            <h1>Cadastro de usuarios</h1>
          </div>
          <Link className="primary-link" to="/users/new">
            Novo usuario
          </Link>
        </div>

        {error && <div className="error-message">{error}</div>}

        <section className="panel">
          {loading ? (
            <p className="muted">Carregando usuarios...</p>
          ) : users.length === 0 ? (
            <p className="muted">Nenhum usuario cadastrado.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Tipo</th>
                    <th>Acoes</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.type}</td>
                      <td className="actions">
                        <Link to={`/users/${user.id}`}>Editar</Link>
                        <button
                          type="button"
                          className="danger-button"
                          onClick={() => handleDelete(user)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Users;
