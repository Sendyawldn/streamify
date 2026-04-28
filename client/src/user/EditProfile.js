import React, { useState, useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import auth from './../auth/auth-helper';
import { read, update } from './api-user.js';

export default function EditProfile() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    redirectToProfile: false,
    error: ''
  });
  const jwt = auth.isAuthenticated();
  const { userId } = useParams();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setValues(v => ({ ...v, error: data.error }));
      } else {
        setValues(v => ({ ...v, name: data.name, email: data.email }));
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [userId, jwt.token]);

  const clickSubmit = () => {
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined
    };
    update({ userId: userId }, { t: jwt.token }, user).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, userId: data._id, redirectToProfile: true });
      }
    });
  };

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  if (values.redirectToProfile) {
    return <Navigate to={'/user/' + userId} replace />;
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Edit Profile</h2>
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
  error: { color: 'red', marginBottom: 15, textAlign: 'center' }
};
