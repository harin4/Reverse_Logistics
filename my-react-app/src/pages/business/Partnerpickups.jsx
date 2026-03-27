import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { pickups } from '../../data/mockData';

const STATUS_STYLE = { Confirmed: 'badge-green', 'In Route': 'badge-cyan', Pending: 'badge-yellow', Scheduled: 'badge-gray' };

export default function PartnerPickups() {
  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Pickups & Scheduling</h1>
          <p className="page-subtitle">Manage today's pickup assignments and schedules</p>
        </div>
      </div>

      {/* Summary row */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: "Today's Pickups", value: pickups.length, color: '#13daec' },
          { label: 'Confirmed',       value: pickups.filter(p=>p.status==='Confirmed').length, color: '#25f459' },
          { label: 'In Route',        value: pickups.filter(p=>p.status==='In Route').length,  color: '#60a5fa' },
          { label: 'Tomorrow',        value: '5',            color: '#facc15' },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pickups list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="fade-in fade-in-delay-2">
        {pickups.map(p => (
          <div key={p.id} className="glass-card" style={{ borderRadius: 14, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(19,218,236,0.1)', border: '2px solid rgba(19,218,236,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span className="material-icons-round" style={{ color: '#13daec', fontSize: 22 }}>person</span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>{p.customer}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{p.address}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
                    <span style={{ fontFamily: 'monospace', color: 'rgba(19,218,236,0.6)' }}>{p.id}</span> · {p.item} · {p.slot}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`badge ${STATUS_STYLE[p.status]}`}>{p.status}</span>
                <button style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(19,218,236,0.1)', border: '1px solid rgba(19,218,236,0.25)', color: '#13daec', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className="material-icons-round" style={{ fontSize: 14 }}>map</span> Navigate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}