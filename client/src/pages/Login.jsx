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


  // VALIDATIONS FORMULAIRE
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateForm = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("Email is required.");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Email is invalid.");
      valid = false;
    }

    // Password
    if (!password) {
      setPasswordError("Password is required.");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      valid = false;
    }

    return valid;
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!validateForm()) return; // Stop si formulaire invalide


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
          {emailError && <p className={styles.loginError}>{emailError}</p>}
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
          {passwordError && <p className={styles.loginError}>{passwordError}</p>}
        </div>

        <button type="submit" disabled={loading} className={styles.loginButton}>
          {loading ? "Logging In..." : "Log In"}
        </button>

        {error && <p className={styles.loginError}>{error}</p>}
      </form>

    </div>

  );
}
