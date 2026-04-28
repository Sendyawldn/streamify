import React, { useState, useEffect } from 'react';
import { Navigate, useParams, Link } from 'react-router-dom';
import auth from './../auth/auth-helper';
import { read } from './api-user.js';
import { listByUser } from './../media/api-media.js';
import MediaList from './../media/MediaList';

export default function Profile() {
  const [user, setUser] = useState({});
  const [media, setMedia] = useState([]);
  const [redirectToSignin, setRedirectToSignin] = useState(false);
  const jwt = auth.isAuthenticated();
  const { userId } = useParams();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ userId: userId }, { t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        setRedirectToSignin(true);
      } else {
        setUser(data);
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [userId, jwt.token]);

  useEffect(() => {
    listByUser({ userId: userId }).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        setMedia(data);
      }
    });
  }, [userId]);

  if (redirectToSignin) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Profile</h2>
      <div style={styles.info}>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Joined: {new Date(user.created).toDateString()}</p>
      </div>
      {auth.isAuthenticated().user && auth.isAuthenticated().user._id === user._id && (
        <div style={styles.actions}>
          <Link to={`/user/edit/${user._id}`}>
            <button style={styles.editBtn}>Edit Profile</button>
          </Link>
          <Link to={`/media/new`}>
            <button style={styles.uploadBtn}>Upload Media</button>
          </Link>
        </div>
      )}
      <hr />
      <h3 style={styles.title}>Videos by {user.name}</h3>
      <MediaList media={media} />
    </div>
  );
}

const styles = {
  card: { maxWidth: 800, margin: '40px auto', padding: 20, boxShadow: '0 4px 8px rgba(0,0,0,0.1)', background: '#fff', borderRadius: 8 },
  title: { textAlign: 'center', color: '#333' },
  info: { fontSize: 16, lineHeight: 1.5 },
  actions: { marginTop: 20, display: 'flex', gap: 10 },
  editBtn: { padding: '10px 15px', backgroundColor: '#ffa000', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  uploadBtn: { padding: '10px 15px', backgroundColor: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }
};
