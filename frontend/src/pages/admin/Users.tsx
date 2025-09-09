import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';
import './Users.css';

export default function Users() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await api(`/api/admin/users?query=${encodeURIComponent(query)}&role=${encodeURIComponent(role)}`);
      setUsers(res.users);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="users-container">
      <div className="floating-card">
        <h1 className="dashboard-title">Users</h1>

        <div className="search-row">
          <input
            className="search-input"
            placeholder="Search"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <select className="search-input" value={role} onChange={e => setRole(e.target.value)}>
            <option value="">All roles</option>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
            <option value="OWNER">OWNER</option>
          </select>
          <button onClick={load} className="btn-primary">Search</button>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <div className="table-container">
          <table className="styled-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td><Link to={`/admin/users/${u.id}`} className="user-link">{u.name}</Link></td>
                  <td>{u.email}</td>
                  <td>{u.address}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
