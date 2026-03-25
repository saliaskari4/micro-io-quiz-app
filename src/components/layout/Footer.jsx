import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.text}>
          © {currentYear} Micro.io. All rights reserved.
        </p>
        <div style={styles.links}>
          <a 
            href="https://github.com/saliaskari4" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.link}
          >
            GitHub
          </a>
          <span style={styles.divider}>•</span>
          <span style={styles.text}>Built with React & Firebase</span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    width: '100%',
    padding: '30px 0',
    backgroundColor: '#ffffff',
    borderTop: '1px solid #f1f5f9',
    marginTop: 'auto', 
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  text: {
    color: '#64748b',
    fontSize: '14px',
    fontWeight: '500',
    margin: 0,
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  link: {
    color: '#3b82f6',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
  },
  divider: {
    color: '#cbd5e1',
    fontSize: '12px',
  }
};

export default Footer;