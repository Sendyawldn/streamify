import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import auth from './../auth/auth-helper';
import { create } from './api-media.js';

export default function NewMedia() {
  const [values, setValues] = useState({
    title: '',
    description: '',
    genre: '',
    video: '',
    redirect: false,
    error: ''
  });
  const jwt = auth.isAuthenticated();

  const clickSubmit = () => {
    let mediaData = new FormData();
    mediaData.append('title', values.title);
    mediaData.append('description', values.description);
    mediaData.append('genre', values.genre);
    if (values.video) {
        mediaData.append('video', values.video);
    } else {
        setValues({...values, error: "Please select a video file"});
        return;
    }

    create({ userId: jwt.user._id }, { t: jwt.token }, mediaData).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: '', mediaId: data.media._id, redirect: true });
      }
    });
  };

  const handleChange = name => event => {
    const value = name === 'video' ? event.target.files[0] : event.target.value;
    setValues({ ...values, [name]: value });
  };

  if (values.redirect) {
    return <Navigate to={'/media/' + values.mediaId} replace />;
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Upload Video</h2>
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
      <div style={styles.formGroup}>
        <label>Video File (MP4)</label>
        <input 
          type="file" 
          accept="video/*" 
          onChange={handleChange('video')}
          style={styles.fileInput}
        />
      </div>
      <br />
      {values.error && (<div style={styles.error}>{values.error}</div>)}
      <button onClick={clickSubmit} style={styles.submitBtn}>
        Upload
      </button>
    </div>
  );
}

const styles = {
  card: { maxWidth: 500, margin: '40px auto', padding: 20, boxShadow: '0 4px 8px rgba(0,0,0,0.1)', background: '#fff', borderRadius: 8 },
  title: { textAlign: 'center', color: '#333' },
  formGroup: { display: 'flex', flexDirection: 'column', marginBottom: 15 },
  input: { padding: 10, fontSize: 16, border: '1px solid #ccc', borderRadius: 4 },
  fileInput: { padding: '10px 0' },
  submitBtn: { width: '100%', padding: 10, fontSize: 16, backgroundColor: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', marginBottom: 15, textAlign: 'center' }
};
