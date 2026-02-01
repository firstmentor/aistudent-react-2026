import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isStudentLoggedIn");
  const studentName = localStorage.getItem("studentName");

  const handleLogout = () => {
    localStorage.removeItem("isStudentLoggedIn");
    localStorage.removeItem("studentName");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container header-wrap">
        <h2 className="logo">
          AI<span>Edu</span>System
        </h2>

        <nav className="nav">
          <Link to="/">Home</Link>

          {isLoggedIn && (
            <>
              <Link to="/evaluation">Evaluation</Link>
              <Link to="/recommendation">AI Recommendation</Link>
              <Link to="/dashboard">Dashboard</Link>
            </>
          )}

          {!isLoggedIn && (
            <Link to="/login" className="btn-login">
              Login
            </Link>
          )}

          {isLoggedIn && (
            <>
              <span className="student-name">Hi, {studentName}</span>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
