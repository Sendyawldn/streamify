import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { create } from './api-user.js';

export default function Signup() {
  const [values, setValues] = useState({
    name: '',
    password: '',
    email: '',
    open: false,
    error: ''
  });

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  const clickSubmit = () => {
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined
    };
    create(user).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: '', open: true });
      }
    });
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Sign Up</h2>
      <div style={styles.formGroup}>
        <label>Name</label>
        <input 
          type="text" 
          value={values.name} 
          onChange={handleChange('name')}
          style={styles.input}
        />
      </div>
      <div style={styles.formGroup}>
        <label>Email</label>
        <input 
          type="email" 
          value={values.email} 
          onChange={handleChange('email')}
          style={styles.input}
        />
      </div>
      <div style={styles.formGroup}>
        <label>Password</label>
        <input 
          type="password" 
          value={values.password} 
          onChange={handleChange('password')}
          style={styles.input}
        />
      </div>
      <br />
      {values.error && (<div style={styles.error}>{values.error}</div>)}
      
      {values.open && (
        <div style={styles.success}>
          New account successfully created. <Link to="/signin">Sign In</Link>.
        </div>
      )}

      <button onClick={clickSubmit} style={styles.submitBtn}>
        Submit
      </button>
    </div>
  );
}

const styles = {
  card: { maxWidth: 400, margin: '40px auto', padding: 20, boxShadow: '0 4px 8px rgba(0,0,0,0.1)', background: '#fff', borderRadius: 8 },
  title: { textAlign: 'center', color: '#333' },
  formGroup: { display: 'flex', flexDirection: 'column', marginBottom: 15 },
  input: { padding: 10, fontSize: 16, border: '1px solid #ccc', borderRadius: 4 },
  submitBtn: { width: '100%', padding: 10, fontSize: 16, backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', marginBottom: 15, textAlign: 'center' },
  success: { color: 'green', marginBottom: 15, textAlign: 'center' }
};
