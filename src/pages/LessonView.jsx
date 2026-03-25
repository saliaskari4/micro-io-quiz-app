import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { getUserData } from "../services/firestoreService";

const lessonContent = {
  1: {
    title: "Introduction to Cloud Computing",
    content: "Cloud computing is the on-demand delivery of IT resources over the internet. Instead of buying and maintaining physical data centers, you can access technology services like computing power, storage, and databases on an as-needed basis from providers like AWS, Google Cloud, or Azure.",
    keyPoints: ["On-demand delivery", "Pay-as-you-go pricing", "No physical hardware maintenance"]
  },
  2: {
    title: "Setting up Firebase & React",
    content: "To integrate Firebase in React, you first need to install the firebase package using npm. Then, you initialize it with your unique configuration keys found in the Firebase Console. This allows your app to communicate with Firebase services.",
    keyPoints: ["npm install firebase", "InitializeApp method", "Configuration object"]
  },
  3: {
    title: "Understanding Cloud Firestore",
    content: "Firestore is a NoSQL document database that lets you easily store, sync, and query data for your mobile and web apps at global scale. Data is stored in documents, which are organized into collections.",
    keyPoints: ["Documents and Collections", "Real-time updates", "Scalable NoSQL structure"]
  },
  4: {
    title: "Firebase Authentication",
    content: "Firebase Auth provides backend services to help authenticate users in your app. It supports authentication using passwords, phone numbers, and popular identity providers like Google and Facebook.",
    keyPoints: ["Easy UI integration", "Secure password handling", "Multiple provider support"]
  },
  5: {
    title: "Deploying with Vercel",
    content: "Vercel is the best platform for frontend developers. It allows you to deploy your React applications instantly by simply connecting your GitHub repository. Every push to your main branch is automatically deployed.",
    keyPoints: ["GitHub Integration", "Automatic deployments", "Optimized for React/Vite"]
  }
};

const LessonView = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const user = auth.currentUser;

  useEffect(() => {
    const fetchUser = async () => {
      if (user) {
        const data = await getUserData(user.uid);
        setUserData(data);
        setLoading(false);
      }
    };
    fetchUser();
  }, [user]);

  const currentDay = userData?.currentDay || 1;
  const lesson = lessonContent[currentDay] || lessonContent[1];

  if (loading) return <div style={styles.loader}>Loading Lesson...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.lessonCard}>
          <span style={styles.dayBadge}>Day {currentDay}</span>
          <h1 style={styles.title}>{lesson.title}</h1>
          
          <div style={styles.contentSection}>
            <p style={styles.text}>{lesson.content}</p>
            
            <h3 style={styles.subTitle}>Key Takeaways:</h3>
            <ul style={styles.list}>
              {lesson.keyPoints.map((point, index) => (
                <li key={index} style={styles.listItem}>{point}</li>
              ))}
            </ul>
          </div>

          <div style={styles.actionArea}>
            <button 
              onClick={() => navigate('/dashboard')} 
              style={styles.backBtn}
            >
              Back
            </button>
            <button 
              onClick={() => navigate('/quiz')} 
              style={styles.quizBtn}
            >
              Take Today's Quiz →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { backgroundColor: '#f8fafc', minHeight: '90vh', padding: '40px 20px', fontFamily: "'Inter', sans-serif" },
  container: { maxWidth: '800px', margin: '0 auto' },
  loader: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', color: '#3b82f6', fontWeight: 'bold' },
  lessonCard: { backgroundColor: '#ffffff', padding: '50px', borderRadius: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9' },
  dayBadge: { backgroundColor: '#eff6ff', color: '#3b82f6', padding: '6px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' },
  title: { fontSize: '32px', fontWeight: '900', color: '#0f172a', marginTop: '20px', marginBottom: '25px' },
  contentSection: { borderTop: '2px solid #f8fafc', paddingTop: '30px' },
  text: { fontSize: '18px', color: '#475569', lineHeight: '1.8', marginBottom: '30px' },
  subTitle: { fontSize: '18px', fontWeight: '700', color: '#1e293b', marginBottom: '15px' },
  list: { paddingLeft: '20px', marginBottom: '40px' },
  listItem: { color: '#64748b', fontSize: '16px', marginBottom: '10px', lineHeight: '1.5' },
  actionArea: { display: 'flex', gap: '15px', borderTop: '2px solid #f8fafc', paddingTop: '30px' },
  backBtn: { flex: 1, padding: '16px', borderRadius: '14px', border: '1.5px solid #e2e8f0', background: 'white', color: '#64748b', fontWeight: '700', cursor: 'pointer' },
  quizBtn: { flex: 2, padding: '16px', borderRadius: '14px', border: 'none', background: '#3b82f6', color: 'white', fontWeight: '800', cursor: 'pointer', boxShadow: '0 10px 20px rgba(59, 130, 246, 0.2)' }
};

export default LessonView;