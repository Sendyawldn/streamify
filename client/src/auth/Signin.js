import React, { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { signin } from './api-auth.js';
import auth from './auth-helper';

export default function Signin({ setAuth }) {
  const [values, setValues] = useState({
    email: '',
    password: '',
    error: '',
    redirectToReferrer: false
  });

  const location = useLocation();

  const clickSubmit = () => {
    const user = {
      email: values.email || undefined,
      password: values.password || undefined
    };

    signin(user).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        auth.authenticate(data, () => {
          setValues({ ...values, error: '', redirectToReferrer: true });
          if(setAuth) setAuth(true); // Optional trigger for Nav bar update
        });
      }
    });
  };

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  if (values.redirectToReferrer) {
    const from = location.state?.from?.pathname || '/';
    return <Navigate to={from} replace />;
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Sign In</h2>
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
  submitBtn: { width: '100%', padding: 10, fontSize: 16, backgroundColor: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', marginBottom: 15, textAlign: 'center' }
};
