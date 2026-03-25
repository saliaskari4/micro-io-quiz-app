import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { getUserData } from "../services/firestoreService";

const quizData = {
  1: {
    question: "What is the primary benefit of Cloud Computing?",
    options: ["Buying physical hardware", "No internet required", "On-demand resources", "Slow processing speeds"],
    correct: 2,
    points: 100
  },
  2: {
    question: "Which command is used to install Firebase in a React project?",
    options: ["npm start firebase", "npm install firebase", "get firebase", "install-fb"],
    correct: 1,
    points: 100
  },
  3: {
    question: "How is data structured in Cloud Firestore?",
    options: ["Tables and Rows", "Documents and Collections", "Folders and Files", "Text files only"],
    correct: 1,
    points: 100
  },
  4: {
    question: "Which Firebase service is used for user authentication?",
    options: ["Firestore", "Hosting", "Authentication", "Storage"],
    correct: 2,
    points: 100
  },
  5: {
    question: "What is the easiest way to deploy an app on Vercel?",
    options: ["Manual file upload", "Connecting a GitHub repository", "Sending code via Email", "Using a USB drive"],
    correct: 1,
    points: 100
  }
};

const QuizView = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const user = auth.currentUser;

  useEffect(() => {
    const loadQuiz = async () => {
      if (user) {
        try {
          const data = await getUserData(user.uid);
          setUserData(data);
        } catch (error) {
          console.error("Error loading user data:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    loadQuiz();
  }, [user]);

  const currentDay = userData?.currentDay || 1;
  const currentQuiz = quizData[currentDay] || quizData[1];

  const handleSubmit = async () => {
    if (selected === null || isUpdating) return;

    setIsUpdating(true);
    const correct = selected === currentQuiz.correct;
    setIsCorrect(correct);
    setSubmitted(true);

    if (correct && user) {
      try {
        const newPoints = (userData?.points || 0) + currentQuiz.points;
        const nextDay = currentDay + 1;

        
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, {
          currentDay: nextDay,
          points: newPoints
        });
        
        console.log("Progress saved! Next day unlocked:", nextDay);
      } catch (error) {
        console.error("Error saving progress:", error);
        alert("Failed to save progress. Please check your connection.");
      }
    }
    setIsUpdating(false);
  };

  if (loading) return <div style={styles.loader}>Loading Quiz Content...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.quizCard}>
        <span style={styles.dayTag}>Day {currentDay} Challenge</span>
        <h2 style={styles.question}>{currentQuiz.question}</h2>

        <div style={styles.optionsGrid}>
          {currentQuiz.options.map((option, index) => (
            <button
              key={index}
              disabled={submitted}
              onClick={() => setSelected(index)}
              style={{
                ...styles.optionBtn,
                border: selected === index ? '2px solid #3b82f6' : '1.5px solid #e2e8f0',
                backgroundColor: submitted && index === currentQuiz.correct ? '#dcfce7' : 
                                submitted && selected === index && !isCorrect ? '#fee2e2' : 
                                selected === index ? '#eff6ff' : 'white',
                color: '#1e293b'
              }}
            >
              {option}
            </button>
          ))}
        </div>

        {!submitted ? (
          <button 
            onClick={handleSubmit} 
            disabled={selected === null || isUpdating}
            style={{...styles.mainBtn, opacity: (selected === null || isUpdating) ? 0.5 : 1}}
          >
            {isUpdating ? "Saving Progress..." : "Check Answer"}
          </button>
        ) : (
          <div style={styles.resultArea}>
            <p style={{color: isCorrect ? '#16a34a' : '#dc2626', fontWeight: '800', fontSize: '18px', marginBottom: '20px'}}>
              {isCorrect ? "🎉 Correct Answer! Day " + (currentDay + 1) + " Unlocked!" : "❌ Wrong Answer! Review the lesson and try again."}
            </p>
            <button onClick={() => navigate('/dashboard')} style={styles.mainBtn}>
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: "'Inter', sans-serif" },
  loader: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#3b82f6', fontWeight: 'bold', fontSize: '20px' },
  quizCard: { maxWidth: '500px', width: '100%', padding: '40px', borderRadius: '32px', background: 'white', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)', textAlign: 'center' },
  dayTag: { color: '#3b82f6', fontWeight: '800', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1.5px' },
  question: { fontSize: '24px', fontWeight: '900', color: '#0f172a', marginTop: '20px', marginBottom: '35px', lineHeight: '1.4' },
  optionsGrid: { display: 'flex', flexDirection: 'column', gap: '15px' },
  optionBtn: { padding: '18px 25px', borderRadius: '16px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease', textAlign: 'left', outline: 'none' },
  mainBtn: { width: '100%', marginTop: '30px', padding: '20px', borderRadius: '18px', background: '#3b82f6', color: 'white', border: 'none', fontWeight: '800', fontSize: '16px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)' },
  resultArea: { marginTop: '10px' }
};

export default QuizView;