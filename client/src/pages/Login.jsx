import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.jsx";

import styles from "./Login.module.css";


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
        setError("Error logging in. Check your credentials.");
      }
    } catch (err) {
      setError("Error logging in. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };



  return (

    <div className={styles.mainLogin}>

      <h1 className={styles.loginH1}>Art Facts</h1>

      <form onSubmit={handleSubmit} className={styles.loginForm}>

        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email"
            className={styles.loginInput}
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Password"
            className={styles.loginInput}
          />
        </div>

        <button type="submit" disabled={loading} className={styles.loginButton}>
          {loading ? "Log In..." : "Log In"}
        </button>

        {error && <p className={styles.loginError}>{error}</p>}
      </form>

    </div>

  );
}
