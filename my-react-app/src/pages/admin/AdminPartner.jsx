import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { partners } from '../../data/mockData';

const TYPE_COLORS = { Repair: 'badge-cyan', Logistics: 'badge-blue', Refurb: 'badge-green', Pickup: 'badge-yellow', Recycle: 'badge-orange' };

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <div style={{ display: 'flex', gap: 1 }}>
        {[1,2,3,4,5].map(s => (
          <span key={s} className="material-icons-round" style={{ fontSize: 12, color: s <= Math.round(rating) ? '#facc15' : 'rgba(255,255,255,0.15)' }}>star</span>
        ))}
      </div>
      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{rating}</span>
    </div>
  );
}

export default function AdminPartners() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = partners.filter(p =>
    (filter === 'All' || p.type === filter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout accentColor="#25f459">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Partner Management</h1>
          <p className="page-subtitle">Manage service & logistics partners across all hubs</p>
        </div>
        <button className="liquid-btn liquid-btn-green" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>add</span> Add Partner
        </button>
      </div>

      {/* Summary row */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Partners', value: '148', icon: 'storefront',   color: '#13daec' },
          { label: 'Active',         value: '136', icon: 'check_circle', color: '#25f459' },
          { label: 'Avg Rating',     value: '4.6', icon: 'star',         color: '#facc15' },
          { label: 'Avg SLA',        value: '93%', icon: 'speed',        color: '#fb923c' },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'white' }}>{s.value}</div>
              </div>
              <span className="material-icons-round" style={{ fontSize: 28, color: s.color, opacity: 0.7 }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filter + Search */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 22, marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 240px' }}>
            <span className="material-icons-round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)', fontSize: 18, pointerEvents: 'none' }}>search</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search partners…" className="glass-input" style={{ paddingLeft: 40 }} />
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['All', 'Repair', 'Logistics', 'Refurb', 'Pickup', 'Recycle'].map(t => (
              <button key={t} onClick={() => setFilter(t)} style={{
                padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit',
                background: filter === t ? 'rgba(37,244,89,0.15)' : 'rgba(255,255,255,0.05)',
                border: filter === t ? '1px solid rgba(37,244,89,0.3)' : '1px solid rgba(255,255,255,0.08)',
                color: filter === t ? '#25f459' : 'rgba(255,255,255,0.55)',
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Partners table */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <table className="glass-table">
          <thead>
            <tr>{['Partner', 'Type', 'City', 'Tasks', 'Rating', 'SLA', 'Status', 'Actions'].map(h => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 9,
                      background: 'linear-gradient(135deg, rgba(19,218,236,0.2), rgba(19,218,236,0.05))',
                      border: '1px solid rgba(19,218,236,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700, color: '#13daec',
                    }}>{p.name[0]}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{p.id}</div>
                    </div>
                  </div>
                </td>
                <td><span className={`badge ${TYPE_COLORS[p.type] || 'badge-gray'}`} style={{ fontSize: 10 }}>{p.type}</span></td>
                <td style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>{p.city}</td>
                <td style={{ fontWeight: 600 }}>{p.tasks}</td>
                <td><Stars rating={p.rating} /></td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${p.sla}%`, background: p.sla >= 90 ? '#25f459' : p.sla >= 80 ? '#facc15' : '#f87171' }} />
                    </div>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{p.sla}%</span>
                  </div>
                </td>
                <td>
                  <span className={`badge ${p.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{p.status}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ padding: '5px 10px', borderRadius: 6, background: 'rgba(19,218,236,0.1)', border: '1px solid rgba(19,218,236,0.2)', color: '#13daec', cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>View</button>
                    <button style={{ padding: '5px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.3)' }}>No partners match your filter.</div>
        )}
      </div>
    </PageLayout>
  );
}