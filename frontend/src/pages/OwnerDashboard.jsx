import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Star, Users, Calendar, Loader2, ArrowUpRight } from 'lucide-react';

const OwnerDashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/owner/dashboard');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <Loader2 className="animate-spin" size={40} color="var(--primary)" />
    </div>
  );

  if (data.length === 0) return (
    <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
      <Star size={48} color="var(--text-muted)" style={{ marginBottom: '20px' }} />
      <h2>No Stores Assigned</h2>
      <p style={{ color: 'var(--text-muted)' }}>You don't have any stores assigned to your account yet. Please contact the administrator.</p>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '8px' }}>Store Performance</h1>
        <p style={{ color: 'var(--text-muted)' }}>Insights and ratings for your stores</p>
      </div>

      {data.map(store => (
        <div key={store.id} style={{ marginBottom: '40px' }}>
          <div className="dashboard-grid" style={{ marginBottom: '24px' }}>
            <div className="glass-card" style={{ padding: '32px' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Average Rating</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{store.averageRating.toFixed(1)}</h2>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={20} fill={s <= Math.round(store.averageRating) ? "#f59e0b" : "none"} color={s <= Math.round(store.averageRating) ? "#f59e0b" : "var(--text-muted)"} />
                  ))}
                </div>
              </div>
            </div>
            <div className="glass-card" style={{ padding: '32px' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Ratings</p>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{store.ratings.length}</h2>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} /> Recent Ratings for {store.name}
            </h3>
            
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {store.ratings.length === 0 ? (
                    <tr>
                      <td colSpan="3" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No ratings yet</td>
                    </tr>
                  ) : (
                    store.ratings.map((rating, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{rating.userName}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            {[1, 2, 3, 4, 5].map(s => (
                              <Star key={s} size={14} fill={s <= rating.score ? "#f59e0b" : "none"} color={s <= rating.score ? "#f59e0b" : "var(--text-muted)"} />
                            ))}
                          </div>
                        </td>
                        <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          {new Date(rating.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OwnerDashboard;
