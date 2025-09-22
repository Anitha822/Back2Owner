import React from 'react';

const TermsAndConditions = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Terms and Conditions</h1>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Introduction</h2>
        <p style={styles.paragraph}>
          Welcome to Lost & Found Campus. By accessing or using our platform, you agree to comply with and be bound by these terms and conditions.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Use of Service</h2>
        <p style={styles.paragraph}>
          The Lost & Found Campus app is intended to facilitate the reporting and matching of lost and found items within the college campus. You agree to use the service responsibly and not post false or misleading information.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>User Responsibilities</h2>
        <p style={styles.paragraph}>
          Users are responsible for the accuracy of the information they submit. Lost & Found Campus is not liable for any loss or damage resulting from inaccurate postings.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Privacy</h2>
        <p style={styles.paragraph}>
          We respect your privacy. Please refer to our Privacy Policy to understand how your data is collected and used.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Limitation of Liability</h2>
        <p style={styles.paragraph}>
          Lost & Found Campus is provided “as is” without warranties of any kind. We do not guarantee that the service will be error-free or uninterrupted.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Changes to Terms</h2>
        <p style={styles.paragraph}>
          We reserve the right to update these terms at any time without prior notice. Continued use of the service constitutes acceptance of the updated terms.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subheading}>Contact Us</h2>
        <p style={styles.paragraph}>
          If you have any questions about these terms, please visit our Contact page.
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

export default TermsAndConditions;
