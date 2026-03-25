import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase"; 
import { createUserProfile } from "../../services/firestoreService"; 

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(userCredential.user, {
        displayName: fullName
      });

      await createUserProfile(userCredential.user.uid, email, fullName);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.authWrapper}>
      <div style={styles.authCard}>
        <div style={styles.logoSection}>
          <span style={styles.logoIcon}>M</span>
          <h2 style={styles.authTitle}>Create Account</h2>
          <p style={styles.authSub}>Join us and start learning today.</p>
          {error && <p style={{color: '#ef4444', fontSize: '13px', fontWeight: '600'}}>{error}</p>}
        </div>

        <form style={styles.form} onSubmit={handleSignup}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input 
              type="text" 
              required 
              value={fullName} 
              style={styles.input} 
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              required 
              value={email} 
              style={styles.input} 
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              required 
              value={password} // Controlled blank input
              style={styles.input} 
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          <button type="submit" style={styles.authBtn}>Sign Up</button>
        </form>

        <p style={styles.switchAuth}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  authWrapper: { backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: "'Inter', sans-serif" },
  authCard: { width: '100%', maxWidth: '420px', padding: '50px 40px', backgroundColor: '#ffffff', borderRadius: '32px', border: '1px solid #f2f2f2', textAlign: 'center', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' },
  logoIcon: { background: '#3b82f6', color: 'white', padding: '8px 16px', borderRadius: '12px', fontWeight: '800', fontSize: '22px', display: 'inline-block', marginBottom: '24px' },
  authTitle: { fontSize: '28px', fontWeight: '900', color: '#001d3d', margin: '0 0 10px 0', letterSpacing: '-0.8px' },
  authSub: { fontSize: '15px', color: '#666', marginBottom: '40px' },
  form: { textAlign: 'left' },
  inputGroup: { marginBottom: '25px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '800', marginBottom: '10px', color: '#001d3d', textTransform: 'uppercase', letterSpacing: '0.8px' },
  input: { width: '100%', padding: '16px', borderRadius: '14px', border: '1.5px solid #eee', fontSize: '15px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#fbfcfe', color: '#001d3d', fontWeight: '500' },
  authBtn: { width: '100%', padding: '18px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '16px', cursor: 'pointer', marginTop: '15px', boxShadow: '0 12px 24px rgba(59, 130, 246, 0.25)' },
  switchAuth: { marginTop: '30px', fontSize: '14px', color: '#666' },
  link: { color: '#3b82f6', fontWeight: '800', textDecoration: 'none' }
};

export default Signup;