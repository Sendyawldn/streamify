import React, { useState, useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import auth from './../auth/auth-helper';
import { read, update } from './api-media.js';

export default function EditMedia() {
  const [values, setValues] = useState({
    title: '',
    description: '',
    genre: '',
    redirect: false,
    error: ''
  });
  const jwt = auth.isAuthenticated();
  const { mediaId } = useParams();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ mediaId: mediaId }, signal).then((data) => {
      if (data && data.error) {
        setValues(v => ({ ...v, error: data.error }));
      } else {
        setValues(v => ({ ...v, title: data.title, description: data.description, genre: data.genre }));
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [mediaId]);

  const clickSubmit = () => {
    const media = {
      title: values.title || undefined,
      description: values.description || undefined,
      genre: values.genre || undefined
    };
    update({ mediaId: mediaId }, { t: jwt.token }, media).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, redirect: true });
      }
    });
  };

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  if (values.redirect) {
    return <Navigate to={'/media/' + mediaId} replace />;
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Edit Media Details</h2>
      <div style={styles.formGroup}>
        <label>Title</label>
        <input 
          type="text" 
          value={values.title} 
          onChange={handleChange('title')}
          style={styles.input}
        />
      </div>
      <div style={styles.formGroup}>
        <label>Description</label>
        <textarea 
          value={values.description} 
          onChange={handleChange('description')}
          style={{ ...styles.input, height: 80 }}
        />
      </div>
      <div style={styles.formGroup}>
        <label>Genre</label>
        <input 
          type="text" 
          value={values.genre} 
          onChange={handleChange('genre')}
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
  card: { maxWidth: 500, margin: '40px auto', padding: 20, boxShadow: '0 4px 8px rgba(0,0,0,0.1)', background: '#fff', borderRadius: 8 },
  title: { textAlign: 'center', color: '#333' },
  formGroup: { display: 'flex', flexDirection: 'column', marginBottom: 15 },
  input: { padding: 10, fontSize: 16, border: '1px solid #ccc', borderRadius: 4 },
  submitBtn: { width: '100%', padding: 10, fontSize: 16, backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', marginBottom: 15, textAlign: 'center' }
};
