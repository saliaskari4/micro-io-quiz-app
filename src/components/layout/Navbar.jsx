import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

const Navbar = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!user) return null; 

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/dashboard" style={styles.logo}>Micro.io 🚀</Link>
        
        <div style={styles.links}>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/lesson" style={styles.link}>Lessons</Link>
          <Link to="/quiz" style={styles.link}>Quizzes</Link>
          <Link to="/profile" style={styles.link}>Profile</Link>
          
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: { 
    backgroundColor: '#ffffff', 
    borderBottom: '1px solid #f1f5f9', 
    padding: '15px 0', 
    position: 'sticky', 
    top: 0, 
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
  },
  container: { 
    maxWidth: '1100px', 
    margin: '0 auto', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '0 20px' 
  },
  logo: { 
    fontSize: '22px', 
    fontWeight: '900', 
    color: '#3b82f6', 
    textDecoration: 'none',
    letterSpacing: '-0.5px'
  },
  links: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '20px' 
  },
  link: { 
    textDecoration: 'none', 
    color: '#475569', 
    fontWeight: '700', 
    fontSize: '14px',
    transition: 'color 0.2s'
  },
  logoutBtn: { 
    background: '#fee2e2', 
    color: '#ef4444', 
    border: 'none', 
    padding: '10px 18px', 
    borderRadius: '12px', 
    fontWeight: '800', 
    cursor: 'pointer',
    fontSize: '13px',
    marginLeft: '10px'
  }
};

export default Navbar;