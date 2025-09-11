import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import './Stores.css';

type Store = {
  id: string;
  name: string;
  address: string;
  overall_rating: number;
  my_rating: number | null;
};

export default function Stores() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [stores, setStores] = useState<Store[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await api(
        `/api/stores?name=${encodeURIComponent(name)}&address=${encodeURIComponent(address)}`
      );
      setStores(res.stores);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submitRating(id: string, stars: number) {
    try {
      await api(`/api/stores/${id}/ratings`, {
        method: 'POST',
        body: JSON.stringify({ stars }),
      });
      await load();
    } catch (e: any) {
      if (e.message.includes('already rated')) {
        await api(`/api/stores/${id}/ratings`, {
          method: 'PATCH',
          body: JSON.stringify({ stars }),
        });
        await load();
      } else setError(e.message);
    }
  }

  return (
    <div className="stores-container">
      <div className="stores-card">
        <h2 className="stores-title">Stores</h2>

        <div className="search-row">
          <input
            className="stores-input"
            placeholder="Search name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="stores-input"
            placeholder="Search address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <button onClick={load} className="btn-search">
            Search
          </button>
        </div>

        {error && <div className="stores-error">{error}</div>}

        <div className="table-wrapper">
          <table className="stores-table">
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
              {stores.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.address}</td>
                  <td>{(s.overall_rating || 0).toFixed(2)}</td>
                  <td>{s.my_rating ?? '-'}</td>
                  <td>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => submitRating(s.id, n)}
                        className="rating-btn"
                      >
                        {n}
                      </button>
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
