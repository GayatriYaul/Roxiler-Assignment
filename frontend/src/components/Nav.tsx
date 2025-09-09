import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import './Nav.css';

export default function Nav() {
  const { user, setUser } = useAuth();
  const nav = useNavigate();

  async function logout() {
    await api('/api/auth/logout', { method: 'POST' });
    setUser(null);
    nav('/login');
  }

  return (
    <nav className="nav-container">
      <div className="nav-logo">Store Ratings</div>
      <div className="nav-links">
        {!user && <Link to="/login" className="nav-link">Login</Link>}
        {user && (
          <>
            <span className="nav-user">Hi, {user.name}</span>
            <Link to="/change-password" className="nav-link">Change Password</Link>
            {user.role === 'ADMIN' && <Link to="/admin" className="nav-link">Admin</Link>}
            {user.role === 'OWNER' && <Link to="/owner" className="nav-link">Owner</Link>}
            <button onClick={logout} className="nav-link logout-btn">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
