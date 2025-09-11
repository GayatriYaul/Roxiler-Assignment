import React, { useState } from 'react';
import { api } from '../api/client';
import './ChangePassword.css';

export default function ChangePassword() {
  const [oldPassword, setOld] = useState('');
  const [newPassword, setNew] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api('/api/auth/change-password', { 
        method: 'POST', 
        body: JSON.stringify({ oldPassword, newPassword }) 
      });
      setMsg('Password updated.');
      setError(null);
      setOld('');
      setNew('');
    } catch (e: any) {
      setError(e.message);
      setMsg(null);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">🔒</div>
        <h2>Change Password</h2>
        {msg && <div className="text-green-400 mb-2">{msg}</div>}
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <form onSubmit={submit} className="form-stack">
          <label>
            Old Password
            <input 
              type="password"
              placeholder="Old Password" 
              value={oldPassword} 
              onChange={e => setOld(e.target.value)} 
              required
            />
          </label>
          <label>
            New Password
            <input 
              type="password"
              placeholder="New Password" 
              value={newPassword} 
              onChange={e => setNew(e.target.value)} 
              required
            />
          </label>
          <button className="btn-primary">Update</button>
        </form>
      </div>
    </div>
  );
}
