import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { getUserData } from "../services/firestoreService";

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const user = auth.currentUser;

  useEffect(() => {
    if (user) {
      getUserData(user.uid).then(data => setUserData(data));
    }
  }, [user]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.avatar}>
          {userData?.displayName?.charAt(0) || "U"}
        </div>
        <h2 style={styles.name}>{userData?.displayName || "User"}</h2>
        <p style={styles.email}>{user?.email}</p>
        
        <div style={styles.statsGrid}>
          <div style={styles.statBox}>
            <span style={styles.statVal}>{userData?.points || 0}</span>
            <span style={styles.statLabel}>Total Points</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statVal}>{userData?.currentDay || 1}</span>
            <span style={styles.statLabel}>Current Day</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '50px 20px', fontFamily: 'Inter, sans-serif' },
  card: { maxWidth: '400px', width: '100%', textAlign: 'center', padding: '40px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #f0f0f0' },
  avatar: { width: '80px', height: '80px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', fontWeight: 'bold', margin: '0 auto 20px' },
  name: { fontSize: '24px', fontWeight: '900', margin: '0 0 5px' },
  email: { color: '#666', marginBottom: '30px' },
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  statBox: { padding: '15px', backgroundColor: '#f8fafc', borderRadius: '15px' },
  statVal: { display: 'block', fontSize: '20px', fontWeight: '800', color: '#3b82f6' },
  statLabel: { fontSize: '12px', color: '#64748b', fontWeight: '600' }
};

export default Profile;