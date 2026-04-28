import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import auth from './../auth/auth-helper';
import { signout } from './../auth/api-auth.js';

const isActive = (location, path) => {
  if (location.pathname === path)
    return { color: '#ff4081' };
  else
    return { color: '#ffffff' };
};

export default function Menu() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={styles.appBar}>
      <Link to="/" style={styles.brand}>
        Streamify
      </Link>
      <div style={styles.navLinks}>
        <Link to="/" style={{ ...styles.link, ...isActive(location, "/") }}>Home</Link>
        <Link to="/users" style={{ ...styles.link, ...isActive(location, "/users") }}>Users</Link>
        
        {!auth.isAuthenticated() && (
          <span>
            <Link to="/signup" style={{ ...styles.link, ...isActive(location, "/signup") }}>Sign Up</Link>
            <Link to="/signin" style={{ ...styles.link, ...isActive(location, "/signin") }}>Sign In</Link>
          </span>
        )}
        
        {auth.isAuthenticated() && (
          <span>
            <Link to="/media/new" style={{ ...styles.link, ...isActive(location, "/media/new") }}>Add Video</Link>
            <Link to={"/user/" + auth.isAuthenticated().user._id} style={{ ...styles.link, ...isActive(location, "/user/" + auth.isAuthenticated().user._id) }}>My Profile</Link>
            <button 
              style={styles.btnLink} 
              onClick={() => {
                signout().then(() => { navigate('/', { replace: true }); });
                auth.clearJWT(() => {});
              }}
            >
              Sign out
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

const styles = {
  appBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1976d2', padding: '10px 30px' },
  brand: { color: '#fff', fontSize: 24, textDecoration: 'none', fontWeight: 'bold' },
  navLinks: { display: 'flex', gap: 15, alignItems: 'center' },
  link: { textDecoration: 'none', fontSize: 16 },
  btnLink: { background: 'none', border: 'none', color: '#fff', fontSize: 16, cursor: 'pointer', padding: 0 }
};
