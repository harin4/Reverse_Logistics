import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { shipments, hubCapacity } from '../../data/mockData';

const SHIP_STATUS = { 'In Transit': 'badge-cyan', Delivered: 'badge-green', Pending: 'badge-yellow' };

export default function LogisticsDashboard() {
  return (
    <PageLayout accentColor="#fb923c">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Logistics Overview</h1>
          <p className="page-subtitle">Hub network, shipment tracking and capacity management</p>
        </div>
        <button className="liquid-btn" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, background: 'linear-gradient(135deg,#fb923c,#ea580c)', boxShadow: '0 4px 15px rgba(251,146,60,0.3)', display: 'flex', alignItems: 'center', gap: 6, color: 'white', border: 'none', cursor: 'pointer' }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>add</span> Schedule Shipment
        </button>
      </div>

      {/* KPIs */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Active Shipments', value: '24',  icon: 'local_shipping',  color: '#fb923c' },
          { label: 'Hub Capacity',     value: '69%', icon: 'warehouse',       color: '#13daec' },
          { label: 'Deliveries Today', value: '8',   icon: 'check_circle',    color: '#25f459' },
          { label: 'In Transit',       value: '16',  icon: 'route',           color: '#60a5fa' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <span className="material-icons-round" style={{ fontSize: 24, color: k.color, marginBottom: 12, display: 'block' }}>{k.icon}</span>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'white', marginBottom: 2 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Hub Capacity */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 24, marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 20 }}>Hub Capacity Status</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {hubCapacity.map(h => {
            const pct = h.capacity;
            const capColor = pct >= 85 ? '#f87171' : pct >= 60 ? '#facc15' : '#25f459';
            return (
              <div key={h.hub}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>Hub-{h.hub}</span>
                  <span style={{ fontSize: 13, color: capColor, fontWeight: 600 }}>{pct}% · {h.current}/{h.max} units</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${capColor}88, ${capColor})` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shipments table */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Active Shipments</h3>
          <button style={{ fontSize: 12, color: '#fb923c', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>View all →</button>
        </div>
        <table className="glass-table">
          <thead><tr>{['Shipment','From','To','Carrier','Items','ETA','Status'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {shipments.map(s => (
              <tr key={s.id}>
                <td><span style={{ fontFamily: 'monospace', color: '#fb923c', fontSize: 12 }}>{s.id}</span></td>
                <td style={{ fontSize: 12 }}>{s.from}</td>
                <td style={{ fontSize: 12 }}>{s.to}</td>
                <td style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>{s.carrier}</td>
                <td style={{ fontWeight: 600 }}>{s.items}</td>
                <td style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>{s.eta}</td>
                <td><span className={`badge ${SHIP_STATUS[s.status] || 'badge-gray'}`}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}