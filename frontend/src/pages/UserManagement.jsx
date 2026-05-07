import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, Filter, Plus, ChevronUp, ChevronDown, Loader2, X, Star } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'USER' });
  const [formError, setFormError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', {
        params: { 
          search, 
          role: roleFilter, 
          sortBy: sort.field, 
          order: sort.order 
        }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter, sort]);

  const handleSort = (field) => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await api.post('/admin/add-user', newUser);
      setShowAddModal(false);
      setNewUser({ name: '', email: '', password: '', address: '', role: 'USER' });
      fetchUsers();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add user');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '8px' }}>User Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>View and manage all registered users</p>
        </div>
        <button className="glass-btn" onClick={() => setShowAddModal(true)}>
          <Plus size={20} /> Add New User
        </button>
      </div>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            placeholder="Search by name, email, or address..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '48px' }}
          />
        </div>
        <select 
          value={roleFilter} 
          onChange={(e) => setRoleFilter(e.target.value)}
          style={{ width: '200px' }}
        >
          <option value="">All Roles</option>
          <option value="ADMIN">Administrator</option>
          <option value="USER">Normal User</option>
          <option value="OWNER">Store Owner</option>
        </select>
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
                      Name {sort.field === 'name' && (sort.order === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
                    </div>
                  </th>
                  <th onClick={() => handleSort('email')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Email {sort.field === 'email' && (sort.order === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
                    </div>
                  </th>
                  <th>Address</th>
                  <th onClick={() => handleSort('role')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Role {sort.field === 'role' && (sort.order === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
                    </div>
                  </th>
                  <th>Store Rating</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No users found</td>
                  </tr>
                ) : (
                  users.map(user => (
                    <tr key={user.id}>
                      <td style={{ fontWeight: 600 }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '250px' }}>{user.address}</td>
                      <td>
                        <span style={{ 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontSize: '0.75rem', 
                          fontWeight: 600,
                          background: user.role === 'ADMIN' ? 'rgba(99, 102, 241, 0.1)' : user.role === 'OWNER' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                          color: user.role === 'ADMIN' ? '#6366f1' : user.role === 'OWNER' ? '#10b981' : 'var(--text)'
                        }}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        {user.role === 'OWNER' ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Star size={16} fill="#f59e0b" color="#f59e0b" />
                            <span style={{ fontWeight: 600 }}>{user.avgRating?.toFixed(1) || '0.0'}</span>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>-</span>
                        )}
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
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>Register New User</h2>
            
            {formError && (
              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input 
                type="text" 
                placeholder="Full Name" 
                value={newUser.name}
                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                required
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={newUser.email}
                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                required
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={newUser.password}
                onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                required
              />
              <textarea 
                placeholder="Address" 
                value={newUser.address}
                onChange={(e) => setNewUser({...newUser, address: e.target.value})}
                required
                rows="3"
                style={{ resize: 'none' }}
              />
              <select 
                value={newUser.role}
                onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                required
              >
                <option value="USER">Normal User</option>
                <option value="ADMIN">Administrator</option>
                <option value="OWNER">Store Owner</option>
              </select>
              <button type="submit" className="glass-btn" style={{ marginTop: '12px' }}>
                Create User
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
