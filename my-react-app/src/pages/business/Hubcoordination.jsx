import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { hubCapacity } from '../../data/mockData';

const HUB_DETAILS = [
  { ...hubCapacity[0], city: 'Chennai',   manager: 'Anita Rao',   inbound: 42, outbound: 28, pending: 64 },
  { ...hubCapacity[1], city: 'Mumbai',    manager: 'Rahul Mehta', inbound: 38, outbound: 31, pending: 45 },
  { ...hubCapacity[2], city: 'Delhi',     manager: 'Priya Singh', inbound: 65, outbound: 48, pending: 72 },
  { ...hubCapacity[3], city: 'Bangalore', manager: 'Kiran Nair',  inbound: 29, outbound: 22, pending: 36 },
  { ...hubCapacity[4], city: 'Hyderabad', manager: 'Raj Kumar',   inbound: 51, outbound: 38, pending: 56 },
];

export default function HubCoordination() {
  return (
    <PageLayout accentColor="#fb923c">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Hub Coordination</h1>
          <p className="page-subtitle">Manage capacity and transfers across all hubs</p>
        </div>
        <button style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, background: 'linear-gradient(135deg,#fb923c,#ea580c)', boxShadow: '0 4px 15px rgba(251,146,60,0.3)', display: 'flex', alignItems: 'center', gap: 6, color: 'white', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>swap_horiz</span> Initiate Transfer
        </button>
      </div>

      <div className="grid-3 fade-in fade-in-delay-1" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Capacity', value: '2,500', icon: 'warehouse',    color: '#fb923c' },
          { label: 'Current Load',   value: '1,750', icon: 'inventory_2',  color: '#13daec' },
          { label: 'Utilization',    value: '70%',   icon: 'donut_large',  color: '#facc15' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <span className="material-icons-round" style={{ fontSize: 24, color: k.color, marginBottom: 10, display: 'block' }}>{k.icon}</span>
            <div style={{ fontSize: 26, fontWeight: 700, color: 'white', marginBottom: 2 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="fade-in fade-in-delay-2">
        {HUB_DETAILS.map(h => {
          const pct = h.capacity;
          const capColor = pct >= 85 ? '#f87171' : pct >= 65 ? '#facc15' : '#25f459';
          return (
            <div key={h.hub} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(251,146,60,0.12)', border: '1px solid rgba(251,146,60,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span className="material-icons-round" style={{ fontSize: 18, color: '#fb923c' }}>warehouse</span>
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'white' }}>Hub-{h.hub}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{h.city} · {h.manager}</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  {[
                    { label: 'Inbound',  value: h.inbound,  color: '#13daec' },
                    { label: 'Outbound', value: h.outbound, color: '#25f459' },
                    { label: 'Pending',  value: h.pending,  color: '#facc15' },
                  ].map(s => (
                    <div key={s.label} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Capacity: {h.current}/{h.max} units</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: capColor }}>{pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${capColor}66, ${capColor})` }} />
              </div>
            </div>
          );
        })}
      </div>
    </PageLayout>
  );
}