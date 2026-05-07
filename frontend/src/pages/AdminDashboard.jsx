import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users, Store, Star, TrendingUp, Loader2 } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <Loader2 className="animate-spin" size={40} color="var(--primary)" />
    </div>
  );

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: <Users size={24} />, color: '#6366f1' },
    { label: 'Total Stores', value: stats?.totalStores || 0, icon: <Store size={24} />, color: '#10b981' },
    { label: 'Total Ratings', value: stats?.totalRatings || 0, icon: <Star size={24} />, color: '#f59e0b' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '8px' }}>System Overview</h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time statistics of the platform</p>
      </div>

      <div className="dashboard-grid">
        {statCards.map((card, i) => (
          <div key={i} className="glass-card" style={{ padding: '32px', display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ 
              background: `${card.color}20`, 
              color: card.color, 
              width: '60px', 
              height: '60px', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              {card.icon}
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>{card.label}</p>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ marginTop: '40px', padding: '32px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '16px' }}>
          <TrendingUp color="var(--success)" size={32} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '12px' }}>Platform Activity</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>
          The platform is healthy and growing. Use the sidebar to manage users and stores or view detailed reports.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
