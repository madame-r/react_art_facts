import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.jsx";

import './Login.css';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const success = await login(email, password);
      if (success) {
        navigate("/dashboard");
      } else {
        setError("Erreur lors de la connexion. Vérifie tes identifiants.");
      }
    } catch (err) {
      setError("Erreur lors de la connexion. Vérifie tes identifiants.");
    } finally {
      setLoading(false);
    }
  };



  return (

    <div id="main-login">

    <h1>Art Facts</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email"
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Password"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Log In..." : "Log In"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

    </div>

  );
}
