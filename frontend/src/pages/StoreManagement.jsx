import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, Plus, ChevronUp, ChevronDown, Loader2, Star, MapPin, Mail, X } from 'lucide-react';

const StoreManagement = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '' });
  const [formError, setFormError] = useState('');

  const fetchStores = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/stores', {
        params: { search, sortBy: sort.field, order: sort.order }
      });
      setStores(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [search, sort]);

  const handleSort = (field) => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await api.post('/admin/add-store', newStore);
      setShowAddModal(false);
      setNewStore({ name: '', email: '', address: '' });
      fetchStores();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add store');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '8px' }}>Store Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Monitor and register new stores</p>
        </div>
        <button className="glass-btn" onClick={() => setShowAddModal(true)}>
          <Plus size={20} /> Add New Store
        </button>
      </div>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '32px' }}>
        <div style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            placeholder="Search stores by name, email, or address..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '48px' }}
          />
        </div>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center' }}>
            <Loader2 className="animate-spin" style={{ margin: '0 auto' }} size={40} color="var(--primary)" />
          </div>
        ) : (
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('name')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Store Name {sort.field === 'name' && (sort.order === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
                    </div>
                  </th>
                  <th onClick={() => handleSort('email')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Email {sort.field === 'email' && (sort.order === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
                    </div>
                  </th>
                  <th>Address</th>
                  <th>Overall Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No stores found</td>
                  </tr>
                ) : (
                  stores.map(store => (
                    <tr key={store.id}>
                      <td style={{ fontWeight: 600 }}>{store.name}</td>
                      <td>{store.email}</td>
                      <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px' }}>{store.address}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Star size={16} fill={store.avgRating > 0 ? "#f59e0b" : "none"} color={store.avgRating > 0 ? "#f59e0b" : "var(--text-muted)"} />
                          <span style={{ fontWeight: 600 }}>{store.avgRating?.toFixed(1) || '0.0'}</span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass-card fade-in" style={{ width: '100%', maxWidth: '500px', padding: '40px', position: 'relative' }}>
            <button onClick={() => setShowAddModal(false)} style={{ position: 'absolute', right: '20px', top: '20px', background: 'none', color: 'var(--text-muted)' }}>
              <X size={24} />
            </button>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>Register New Store</h2>
            
            {formError && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleAddStore} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input 
                type="text" 
                placeholder="Store Name" 
                value={newStore.name}
                onChange={(e) => setNewStore({...newStore, name: e.target.value})}
                required
              />
              <input 
                type="email" 
                placeholder="Store Email" 
                value={newStore.email}
                onChange={(e) => setNewStore({...newStore, email: e.target.value})}
                required
              />
              <textarea 
                placeholder="Store Address" 
                value={newStore.address}
                onChange={(e) => setNewStore({...newStore, address: e.target.value})}
                required
                rows="3"
                style={{ resize: 'none' }}
              />
              <button type="submit" className="glass-btn" style={{ marginTop: '12px' }}>
                Create Store
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreManagement;
