import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Store, 
  Users, 
  Star, 
  LogOut, 
  Settings,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const adminLinks = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/users', icon: <Users size={20} />, label: 'Users' },
    { to: '/admin/stores', icon: <Store size={20} />, label: 'Stores' },
  ];

  const userLinks = [
    { to: '/user/stores', icon: <Store size={20} />, label: 'Browse Stores' },
  ];

  const ownerLinks = [
    { to: '/owner/dashboard', icon: <LayoutDashboard size={20} />, label: 'My Store' },
  ];

  const commonLinks = [
    { to: '/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  const links = user?.role === 'ADMIN' ? adminLinks : user?.role === 'OWNER' ? ownerLinks : userLinks;

  return (
    <aside className="glass-card" style={{ 
      width: '280px', 
      height: 'calc(100vh - 40px)', 
      margin: '20px', 
      position: 'fixed',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', paddingLeft: '8px' }}>
        <div style={{ background: 'var(--primary)', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Star color="white" fill="white" size={24} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>RateIt</h2>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {links.map(link => (
          <NavLink 
            key={link.to} 
            to={link.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              transition: 'all 0.3s'
            }}
          >
            {link.icon}
            <span style={{ fontWeight: 500 }}>{link.label}</span>
          </NavLink>
        ))}
        
        <div style={{ margin: '20px 0', borderTop: '1px solid var(--border)' }}></div>
        
        {commonLinks.map(link => (
          <NavLink 
            key={link.to} 
            to={link.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px'
            }}
          >
            {link.icon}
            <span style={{ fontWeight: 500 }}>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <div className="glass-card" style={{ padding: '12px', marginBottom: '16px', background: 'rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 600 }}>
              {user?.name?.charAt(0)}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user?.role.toLowerCase()}</p>
            </div>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="glass-btn-secondary"
          style={{ width: '100%', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .nav-link { color: var(--text-muted); }
        .nav-link:hover { background: rgba(255,255,255,0.05); color: var(--text); }
        .nav-link.active { background: var(--primary); color: white; }
      `}} />
    </aside>
  );
};

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ 
        marginLeft: '320px', 
        padding: '40px', 
        width: 'calc(100% - 320px)',
        minHeight: '100vh'
      }}>
        <div className="fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
