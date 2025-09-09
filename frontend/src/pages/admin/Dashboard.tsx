import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';
import './Dashboard.css';

export default function Dashboard() {
  const [m, setM] = useState<{ users: number; stores: number; ratings: number } | null>(null);

  useEffect(() => {
    api('/api/admin/metrics').then(setM);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="floating-card">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <div className="metrics-grid">
          <div className="metric-box">Users: {m?.users ?? '...'}</div>
          <div className="metric-box">Stores: {m?.stores ?? '...'}</div>
          <div className="metric-box">Ratings: {m?.ratings ?? '...'}</div>
        </div>
        <div className="dashboard-links">
          <Link to="/admin/users" className="btn-primary">Manage Users</Link>
          <Link to="/admin/stores" className="btn-primary">Manage Stores</Link>
        </div>
      </div>
    </div>
  );
}
