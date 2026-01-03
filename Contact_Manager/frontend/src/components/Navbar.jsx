import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setToken } from '../api';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
  };
  return (
    <nav className="nav">
      <div className="brand">Contact Manager</div>
      <div className="links">
        {user ? (
          <>
            <span className="user">{user.name}</span>
            <Link to="/">Contacts</Link>
            <button onClick={logout} className="btn small">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
