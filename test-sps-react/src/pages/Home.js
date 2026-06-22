import React from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthService from "../services/AuthService";

function Home() {
  const navigate = useNavigate();
  const user = AuthService.getUser();

  function handleSignOut() {
    AuthService.signOut();
    navigate("/sign-in");
  }

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <strong>SPS</strong>
          <span>Gestao de usuarios</span>
        </div>
        <button type="button" className="secondary-button" onClick={handleSignOut}>
          Sair
        </button>
      </header>

      <main className="content">
        <section className="panel">
          <p className="eyebrow">Bem-vindo</p>
          <h1>Ola, {user?.name || "usuario"}.</h1>
          <p className="muted">
            Use o painel para cadastrar, listar, editar e excluir usuarios.
          </p>
          <Link className="primary-link" to="/users">
            Ver usuarios
          </Link>
        </section>
      </main>
    </div>
  );
}

export default Home;
