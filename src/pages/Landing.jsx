import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Landing = () => {
  return (
    <div style={styles.pageWrapper}>
    
      <nav style={styles.navbar}>
        <div style={styles.container}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>M</span> Micro.io
          </div>
          <div style={styles.navLinks}>
            <span style={styles.link}>Lessons</span>
            <span style={styles.link}>Quizzes</span>
            <span style={styles.link}>Profile</span>
          </div>
          <div style={styles.navRight}>
            <Link to="/login" style={styles.signIn}>Sign In</Link>
            <Link to="/signup">
              <button style={styles.getStartedBtn}>Start Learning</button>
            </Link>
          </div>
        </div>
      </nav>

      
      <header style={styles.heroSection}>
        <div style={styles.container}>
          <div style={styles.heroFlex}>
            
          
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={styles.heroText}
            >
              
              <h1 style={styles.title}>
                Learn Faster with Daily Quizzes <br />
                <span style={{color: '#3b82f6'}}>Step-by-Step</span>
              </h1>
              <p style={styles.subText}>
                Join our 21-day challenge. Get one micro-lesson every day, 
                solve instant quizzes, and track your progress to earn a certificate.
              </p>
              <div style={styles.btnGroup}>
                
              </div>
            </motion.div>

            {/* Right side: Visual Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={styles.heroCardSide}
            >
              <div style={styles.previewCard}>
                <div style={styles.cardHeader}>
                   <div style={{...styles.dot, background: '#ff5f56'}}></div>
                   <div style={{...styles.dot, background: '#ffbd2e'}}></div>
                   <div style={{...styles.dot, background: '#27c93f'}}></div>
                </div>
                <div style={styles.cardInner}>
                  <span style={styles.tag}>DAY 01 QUIZ</span>
                  <h3 style={styles.cardHeading}>React + Firebase</h3>
                  <div style={styles.quizLine}>
                    <span>Q: How to protect routes?</span>
                    <div style={styles.answerBox}>Answer: Auth State Listener ✅</div>
                  </div>
                </div>
                
              </div>
            </motion.div>

          </div>
        </div>
      </header>
    </div>
  );
};

const styles = {
  pageWrapper: {
    backgroundColor: '#ffffff', 
    color: '#001d3d',
    fontFamily: "'Inter', sans-serif",
    minHeight: '100vh',
    width: '100%',
    margin: 0,
    padding: 0,
  },
  container: {
    maxWidth: '1150px', 
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    boxSizing: 'border-box',
  },
  navbar: {
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid #f2f2f2',
    backgroundColor: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: { fontSize: '22px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' },
  logoIcon: { background: '#3b82f6', color: 'white', padding: '4px 10px', borderRadius: '8px' },
  navLinks: { display: 'flex', gap: '30px', fontWeight: '500', color: '#666' },
  link: { cursor: 'pointer', fontSize: '15px' },
  navRight: { display: 'flex', alignItems: 'center', gap: '20px' },
  signIn: { textDecoration: 'none', color: '#001d3d', fontWeight: '600' },
  getStartedBtn: { 
    background: '#3b82f6', color: 'white', border: 'none', 
    padding: '12px 24px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' 
  },
  heroSection: {
    padding: '100px 0',
    display: 'flex',
    alignItems: 'center',
  },
  heroFlex: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '50px',
    width: '100%',
    flexWrap: 'wrap',
  },
  heroText: { flex: 1.2, minWidth: '320px' },
  badge: { 
    background: '#eff6ff', color: '#3b82f6', padding: '6px 12px', 
    borderRadius: '20px', fontSize: '13px', fontWeight: '700', 
    display: 'inline-block', marginBottom: '20px' 
  },
  title: { fontSize: 'clamp(38px, 5vw, 64px)', fontWeight: '900', lineHeight: 1.1, margin: '0 0 20px 0' },
  subText: { fontSize: '18px', color: '#555', lineHeight: '1.6', maxWidth: '500px', marginBottom: '35px' },
  btnGroup: { display: 'flex', gap: '15px' },
  primaryBtn: { 
    background: '#3b82f6', color: 'white', border: 'none', 
    padding: '16px 35px', borderRadius: '12px', fontWeight: '800', cursor: 'pointer' 
  },
  secondaryBtn: { 
    background: 'white', color: '#001d3d', border: '1px solid #ddd', 
    padding: '16px 35px', borderRadius: '12px', fontWeight: '800', cursor: 'pointer' 
  },
  heroCardSide: { flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' },
  previewCard: {
    background: '#001d3d', 
    width: '100%', maxWidth: '450px', borderRadius: '25px', padding: '35px', position: 'relative',
    boxShadow: '0 25px 50px rgba(0,29,61,0.15)'
  },
  cardHeader: { display: 'flex', gap: '6px', marginBottom: '25px' },
  dot: { width: '9px', height: '9px', borderRadius: '50%' },
  cardInner: { background: 'white', padding: '25px', borderRadius: '18px' },
  tag: { color: '#3b82f6', fontSize: '11px', fontWeight: '800' },
  cardHeading: { fontSize: '22px', margin: '8px 0', fontWeight: '800' },
  quizLine: { marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '15px' },
  answerBox: { background: '#ecfdf5', color: '#047857', padding: '10px', borderRadius: '8px', fontSize: '13px', marginTop: '8px', fontWeight: '700' },
  floatingBadge: {
    position: 'absolute', bottom: '-15px', right: '15px', 
    background: '#3b82f6', color: 'white', padding: '12px 20px', 
    borderRadius: '12px', fontSize: '13px', fontWeight: '800', border: '4px solid white'
  }
};

export default Landing;