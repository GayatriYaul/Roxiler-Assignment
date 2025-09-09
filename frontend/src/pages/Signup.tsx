import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import './Signup.css'; // Custom CSS

export default function Signup() {
  const [name, setName] = useState('Normal User Sample Name Long');
  const [email, setEmail] = useState('user@demo.com');
  const [address, setAddress] = useState('123 User Street, City, Country');
  const [password, setPassword] = useState('User@123!');
  const [error, setError] = useState<string | null>(null);

  const { setUser } = useAuth();
  const nav = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await api('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, address, password }),
      });
      setUser(res.user);
      nav('/');
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Create Your Account</h2>
        {error && <div className="signup-error">{error}</div>}
        <form onSubmit={submit} className="signup-form">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label>Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter a strong password"
            required
          />

          <button type="submit" className="btn-submit">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
