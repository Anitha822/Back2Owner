import React from 'react';

const About = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>About Lost & Found Campus</h1>
      <p style={styles.paragraph}>
        Welcome to <strong>Lost & Found Campus</strong>, your trusted platform to reconnect
        with lost belongings on our college campus.
      </p>
      <section style={styles.section}>
        <h2 style={styles.subheading}>Our Mission</h2>
        <p style={styles.paragraph}>
          We aim to create a seamless and trustworthy environment where students and staff
          can report lost or found items, and connect effortlessly.
        </p>
      </section>
      <section style={styles.section}>
        <h2 style={styles.subheading}>How It Works</h2>
        <p style={styles.paragraph}>
          Lost an item? Post the details here. Found something? Upload its information.
          Our smart matching system helps connect the dots, so you can reunite with your belongings quickly.
        </p>
      </section>
      <section style={styles.section}>
        <h2 style={styles.subheading}>Get In Touch</h2>
        <p style={styles.paragraph}>
          For any assistance or feedback, please visit the <strong>Contact</strong> page.
          We're here to help!
        </p>
      </section>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '720px',
    margin: '40px auto',
    fontFamily: "'Poppins', sans-serif",
    padding: '0 20px',
    color: '#333',
    lineHeight: '1.6',
  },
  heading: {
    fontWeight: '600',
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#1a1a1a',
  },
  subheading: {
    fontWeight: '600',
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
    color: '#444',
  },
  paragraph: {
    fontWeight: '400',
    fontSize: '1.125rem',
    marginBottom: '1.25rem',
  },
  section: {
    marginBottom: '2rem',
  },
};

export default About;

