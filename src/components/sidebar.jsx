import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, CreditCard, MessageSquare,
  Calendar, Bell, Shield, UserCheck, Settings, LogOut, Wifi
} from 'lucide-react';

const navItems = [
  {
    section: 'Overview',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
      { icon: Bell, label: 'Notices', to: '/notices', badge: '3', badgeColor: 'teal' },
    ]
  },
  {
    section: 'Security',
    items: [
      { icon: Shield, label: 'Visitor Log', to: '/visitors', badge: '5', badgeColor: '' },
      { icon: UserCheck, label: 'Staff', to: '/staff' },
    ]
  },
  {
    section: 'Community',
    items: [
      { icon: CreditCard, label: 'Payments', to: '/payments' },
      { icon: MessageSquare, label: 'Complaints', to: '/complaints', badge: '2', badgeColor: 'amber' },
      { icon: Calendar, label: 'Amenities', to: '/amenities' },
      { icon: Users, label: 'Residents', to: '/residents' },
    ]
  },
  {
    section: 'System',
    items: [
      { icon: Settings, label: 'Settings', to: '/settings' },
    ]
  }
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  function handleLogout() {
    navigate('/');
  }

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 99,
            display: window.innerWidth <= 768 ? 'block' : 'none'
          }}
        />
      )}

      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: 'linear-gradient(135deg, var(--teal), #63b3ed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Wifi size={16} color="#080c1a" strokeWidth={2.5} />
            </div>
            <div>
              <div className="sidebar-logo-text">GateSense</div>
              <div className="sidebar-logo-badge">v1.0</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((section) => (
            <div key={section.section}>
              <div className="nav-section-label">{section.section}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                    onClick={() => window.innerWidth <= 768 && onClose()}
                  >
                    <Icon size={16} strokeWidth={2} />
                    {item.label}
                    {item.badge && (
                      <span className={`nav-badge ${item.badgeColor}`}>{item.badge}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={handleLogout}
            className="nav-item"
            style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            <LogOut size={16} strokeWidth={2} />
            Logout
          </button>
          <div className="sidebar-user">
            <div className="user-avatar">RK</div>
            <div>
              <div className="user-info-name">Rahul Kumar</div>
              <div className="user-info-role">Admin · Block A</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}