import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp, ROLES } from '../../context/AppContext';

const NAV_CONFIG = {
  [ROLES.ADMIN]: [
    { to: '/admin',                    icon: 'dashboard',        label: 'Overview' },
    { to: '/admin/partners',           icon: 'storefront',       label: 'Partners' },
    { to: '/admin/returns',            icon: 'inventory_2',      label: 'Returns' },
    { to: '/admin/logistics',          icon: 'local_shipping',   label: 'Logistics' },
    { to: '/admin/sustainability',     icon: 'eco',              label: 'ESG Metrics' },
    { to: '/admin/financial',          icon: 'account_balance',  label: 'Financial' },
  ],
  [ROLES.BUSINESS]: [
    { to: '/business',                 icon: 'dashboard',        label: 'Dashboard' },
    { to: '/business/returns',         icon: 'inventory_2',      label: 'Return Requests' },
    { to: '/business/analytics',       icon: 'bar_chart',        label: 'Analytics' },
    { to: '/business/financial',       icon: 'account_balance',  label: 'Financial' },
  ],
  [ROLES.CUSTOMER]: [
    { to: '/customer',                 icon: 'dashboard',        label: 'Overview' },
    { to: '/customer/returns',         icon: 'inventory_2',      label: 'My Returns' },
    { to: '/customer/initiate',        icon: 'add_circle',       label: 'New Return' },
    { to: '/customer/tracking',        icon: 'location_on',      label: 'Track Pickup' },
    { to: '/customer/refunds',         icon: 'payments',         label: 'Refunds' },
    { to: '/customer/impact',          icon: 'eco',              label: 'My Impact' },
  ],
  [ROLES.PARTNER]: [
    { to: '/partner',                  icon: 'dashboard',        label: 'Dashboard' },
    { to: '/partner/repair',           icon: 'build',            label: 'Repair Tasks' },
    { to: '/partner/inspection',       icon: 'search',           label: 'Inspection' },
    { to: '/partner/pickups',          icon: 'local_shipping',   label: 'Pickups' },
  ],
  [ROLES.LOGISTICS]: [
    { to: '/logistics',                icon: 'dashboard',        label: 'Overview' },
    { to: '/logistics/hub',            icon: 'warehouse',        label: 'Hub & Capacity' },
    { to: '/logistics/shipments',      icon: 'local_shipping',   label: 'Shipments' },
    { to: '/logistics/analytics',      icon: 'bar_chart',        label: 'Analytics' },
    { to: '/logistics/performance',    icon: 'leaderboard',      label: 'Performance' },
  ],
};

const ROLE_META = {
  [ROLES.ADMIN]:     { label: 'Admin',           color: '#25f459', bg: '#102214' },
  [ROLES.BUSINESS]:  { label: 'Business User',   color: '#13daec', bg: '#102022' },
  [ROLES.CUSTOMER]:  { label: 'Customer',        color: '#13daec', bg: '#102022' },
  [ROLES.PARTNER]:   { label: 'Service Partner', color: '#13daec', bg: '#102022' },
  [ROLES.LOGISTICS]: { label: 'Logistics',       color: '#fb923c', bg: '#1a1208' },
};

export default function Sidebar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  if (!user) return null;

  const nav = NAV_CONFIG[user.role] || [];
  const meta = ROLE_META[user.role];

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside style={{
      width: 230, flexShrink: 0, display: 'flex', flexDirection: 'column',
      background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(24px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      minHeight: '100vh', position: 'sticky', top: 0, height: '100vh',
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${meta.color}33, ${meta.color}11)`,
            border: `1px solid ${meta.color}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="material-icons-round" style={{ color: meta.color, fontSize: 20 }}>recycling</span>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'white' }}>EcoLoop</div>
            <div style={{ fontSize: 10, color: meta.color, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{meta.label}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {nav.map(item => (
          <NavLink key={item.to} to={item.to} end={item.to.split('/').length === 2}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 9, marginBottom: 2,
              textDecoration: 'none', fontSize: 13, fontWeight: 500,
              color: isActive ? meta.color : 'rgba(255,255,255,0.6)',
              background: isActive ? `${meta.color}12` : 'transparent',
              border: isActive ? `1px solid ${meta.color}25` : '1px solid transparent',
              transition: 'all 0.2s',
            })}>
            <span className="material-icons-round" style={{ fontSize: 18 }}>{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '14px 14px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
            background: `linear-gradient(135deg, ${meta.color}, ${meta.color}99)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#102022',
          }}>{user.avatar}</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 12px', borderRadius: 8, background: 'rgba(248,113,113,0.08)',
          border: '1px solid rgba(248,113,113,0.15)', color: '#f87171',
          cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
        }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>logout</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
}