import { FiLogOut } from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext.jsx";


import styles from "./Navbar.module.css";



export default function Navbar() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Optionnel : tu peux aussi rediriger vers la page login ici
    // ex: useNavigate, mais on le fera dans Dashboard après
  };

  return (
    <header>

      <nav className={styles.navTop}>
        <div className={styles.navLogo}>Art Facts</div>
        <div className={styles.navLogout} onClick={handleLogout}>
          <p className={styles.logoutTxt}>Log Out</p>
          <FiLogOut className={styles.logoutIcon} />
        </div>

      </nav>

    </header>
  );
}


