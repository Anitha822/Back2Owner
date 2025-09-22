import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Privacy Policy</h1>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Introduction</h2>
        <p style={styles.paragraph}>
          At Lost & Found Campus, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our platform.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Information We Collect</h2>
        <p style={styles.paragraph}>
          We collect information you provide directly when posting lost or found items, including contact details, descriptions, and any other relevant data necessary to facilitate matching and communication.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>How We Use Your Information</h2>
        <p style={styles.paragraph}>
          Your information is used solely to operate and improve the Lost & Found Campus service, match lost items with found reports, and facilitate communication between users.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Data Security</h2>
        <p style={styles.paragraph}>
          We implement reasonable security measures to protect your data from unauthorized access or disclosure. However, no method of transmission over the internet is 100% secure.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Third-Party Sharing</h2>
        <p style={styles.paragraph}>
          We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist us in operating the platform under strict confidentiality agreements.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Your Choices</h2>
        <p style={styles.paragraph}>
          You may update or delete your lost or found item postings at any time. For any requests regarding your data, please contact us via the Contact page.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Changes to This Policy</h2>
        <p style={styles.paragraph}>
          We may update this Privacy Policy periodically. Continued use of the service after changes means you accept the new terms.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Contact Us</h2>
        <p style={styles.paragraph}>
          For any questions or concerns about your privacy, please visit our Contact page.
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

export default PrivacyPolicy;
