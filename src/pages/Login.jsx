import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../api/axios"; // Axios instance
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/login", {
        email,
        password
      });

      // simple frontend flag
      localStorage.setItem("isStudentLoggedIn", "true");

      navigate("/dashboard");

    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <section className="login">
      <div className="login-box">
        <h2>Login</h2>
        <p className="subtitle">Access your AI Student Evaluation Dashboard</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Login As</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn-login">Login</button>


        </form>
      </div>
    </section>
  );
};

export default Login;
