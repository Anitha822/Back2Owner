import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields.');
      return;
    }

    // Here, you would typically send form data to your backend or email service
    // For now, we'll just simulate success:
    setStatus('Thank you for contacting us! We will get back to you shortly.');

    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Contact Us</h1>
      <p style={styles.paragraph}>
        Have questions or feedback? We'd love to hear from you! Please fill out the form below.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label} htmlFor="name">Name</label>
        <input
          style={styles.input}
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
        />

        <label style={styles.label} htmlFor="email">Email</label>
        <input
          style={styles.input}
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
        />

        <label style={styles.label} htmlFor="message">Message</label>
        <textarea
          style={{ ...styles.input, height: '120px', resize: 'vertical' }}
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message here..."
        />

        <button type="submit" style={styles.button}>Send Message</button>
      </form>

      {status && <p style={styles.status}>{status}</p>}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '0 20px',
    fontFamily: "'Poppins', sans-serif",
    color: '#333',
  },
  heading: {
    fontWeight: '600',
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#1a1a1a',
  },
  paragraph: {
    fontSize: '1.125rem',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontWeight: '600',
    marginBottom: '6px',
    marginTop: '12px',
  },
  input: {
    padding: '10px 12px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontFamily: "'Poppins', sans-serif",
  },
  button: {
    marginTop: '20px',
    padding: '12px',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '5px',
    color: '#fff',
    fontWeight: '600',
    fontSize: '1.125rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  status: {
    marginTop: '20px',
    fontWeight: '600',
    color: '#007bff',
  },
};

export default Contact;
