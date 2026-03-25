import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase"; 
import { doc, onSnapshot } from "firebase/firestore";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const user = auth.currentUser;
  
  const days = Array.from({ length: 21 }, (_, i) => i + 1);

  useEffect(() => {
    let unsubscribe = () => {};

    if (user) {
    
      const userRef = doc(db, "users", user.uid);
      
      unsubscribe = onSnapshot(userRef, (docSnap) => {
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        } else {
          console.log("No such user document!");
        }
        setLoading(false);
      }, (error) => {
        console.error("Error listening to user data:", error);
        setLoading(false);
      });
    }

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div style={styles.loadingScreen}>
        <h2 style={{ color: '#3b82f6', fontFamily: 'Inter, sans-serif' }}>Updating your progress...</h2>
      </div>
    );
  }

  const currentDay = userData?.currentDay || 1;
  const totalPoints = userData?.points || 0;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.welcome}>
              Hello, {userData?.displayName || "Learner"}! 
            </h1>
            <p style={styles.sub}>You have earned {totalPoints} points. Reach Day 21 to master Cloud!</p>
          </div>
          
          <div style={styles.statsCard}>
            <span style={styles.statNum}>{totalPoints}</span>
            <span style={styles.statLabel}>Total Points</span>
          </div>
        </header>

        <div style={styles.grid}>
          {days.map((day) => {
            const isLocked = day > currentDay;
            const isCompleted = day < currentDay;
            const isActive = day === currentDay;

            return (
              <div 
                key={day} 
                style={{
                  ...styles.dayCard,
                  opacity: isLocked ? 0.6 : 1,
                  cursor: isActive ? 'pointer' : isCompleted ? 'pointer' : 'default',
                  border: isActive ? '2.5px solid #3b82f6' : '1px solid #f1f5f9',
                  background: isCompleted ? '#f0fdf4' : isActive ? '#ffffff' : '#f8fafc',
                  transform: isActive ? 'scale(1.02)' : 'scale(1)',
                  boxShadow: isActive ? '0 10px 25px rgba(59, 130, 246, 0.1)' : '0 4px 6px rgba(0,0,0,0.02)'
                }}
                onClick={() => {
                  
                  if (!isLocked) {
                    navigate('/lesson');
                  }
                }}
              >
                <span style={{
                  ...styles.dayNum,
                  color: isCompleted ? '#22c55e' : '#3b82f6'
                }}>
                  Day {day < 10 ? `0${day}` : day}
                </span>
                <h3 style={styles.dayTitle}>
                  {isActive ? "Start Lesson" : isCompleted ? "Completed ✅" : "Locked 🔒"}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { backgroundColor: '#ffffff', minHeight: 'calc(100vh - 70px)', padding: '40px 20px', fontFamily: "'Inter', sans-serif" },
  container: { maxWidth: '1100px', margin: '0 auto' },
  loadingScreen: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px', paddingBottom: '20px', borderBottom: '2px solid #f8fafc' },
  welcome: { fontSize: '36px', fontWeight: '900', color: '#0f172a', margin: 0, letterSpacing: '-1.5px' },
  sub: { color: '#64748b', marginTop: '8px', fontSize: '16px', fontWeight: '500' },
  statsCard: { background: '#eff6ff', padding: '15px 30px', borderRadius: '20px', textAlign: 'center', border: '1px solid #dbeafe' },
  statNum: { display: 'block', fontSize: '28px', fontWeight: '900', color: '#3b82f6', lineHeight: '1' },
  statLabel: { fontSize: '11px', fontWeight: '800', color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '5px', display: 'block' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '25px' },
  dayCard: { padding: '40px 20px', borderRadius: '32px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', textAlign: 'center' },
  dayNum: { fontSize: '13px', fontWeight: '900', display: 'block', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' },
  dayTitle: { fontSize: '17px', fontWeight: '800', color: '#1e293b', margin: 0 }
};

export default Dashboard;