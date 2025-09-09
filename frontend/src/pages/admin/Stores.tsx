import React, { useEffect, useState } from 'react';
import { api } from '../../api/client';
import './Stores.css';

type Store = { id: string; name: string; address: string; overall_rating: number; my_rating: number | null };

export default function Stores() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [stores, setStores] = useState<Store[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await api(`/api/stores?name=${encodeURIComponent(name)}&address=${encodeURIComponent(address)}`);
      setStores(res.stores);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function submitRating(id: string, stars: number) {
    try {
      await api(`/api/stores/${id}/ratings`, { method: 'POST', body: JSON.stringify({ stars }) });
      await load();
    } catch (e: any) {
      if (e.message.includes('already rated')) {
        await api(`/api/stores/${id}/ratings`, { method: 'PATCH', body: JSON.stringify({ stars }) });
        await load();
      } else setError(e.message);
    }
  }

  return (
    <div className="stores-container">
      <div className="floating-card">
        <h1 className="dashboard-title">Stores</h1>

        <div className="search-row">
          <input
            className="search-input"
            placeholder="Search name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            className="search-input"
            placeholder="Search address"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
          <button onClick={load} className="btn-primary">Search</button>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <div className="table-container">
          <table className="styled-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Overall Rating</th>
                <th>My Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(s => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.address}</td>
                  <td>{(s.overall_rating || 0).toFixed(2)}</td>
                  <td>{s.my_rating ?? '-'}</td>
                  <td>
                    {[1,2,3,4,5].map(n => (
                      <button key={n} onClick={() => submitRating(s.id, n)} className="btn-rating">{n}</button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
