import { FiLogOut } from "react-icons/fi"; 
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Navbar() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Optionnel : tu peux aussi rediriger vers la page login ici
    // ex: useNavigate, mais on le fera dans Dashboard après
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.title}>Art Facts</div>
      <button onClick={handleLogout} style={styles.logoutButton}>
        <FiLogOut size={20} style={{ marginRight: 8 }} />
        Déconnexion
      </button>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 1rem",
    backgroundColor: "#282c34",
    color: "white",
  },
  title: {
    fontWeight: "bold",
    fontSize: "1.2rem",
  },
  logoutButton: {
    backgroundColor: "transparent",
    border: "none",
    color: "white",
    fontSize: "1rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
};
