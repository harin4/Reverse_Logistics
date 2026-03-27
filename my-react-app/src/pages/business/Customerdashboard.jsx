import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { customerMetrics, returns, statusColor } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const TIMELINE_STEPS = ['Requested', 'Pickup Scheduled', 'In Transit', 'Inspected', 'Resolved'];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const myReturns = returns.slice(0, 3);
  const colorMap = { cyan: '#13daec', green: '#25f459', emerald: '#34d399' };

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Welcome back — here's what's happening with your returns.</p>
        </div>
        <button className="liquid-btn" onClick={() => navigate('/customer/initiate')}
          style={{ padding: '11px 22px', borderRadius: 9, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 18 }}>add</span> Start New Return
        </button>
      </div>

      {/* Metrics */}
      <div className="grid-3 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {customerMetrics.map((m, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 24, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `${colorMap[m.color] || '#13daec'}18`, filter: 'blur(16px)', pointerEvents: 'none' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ padding: 8, borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="material-icons-round" style={{ color: colorMap[m.color] || '#13daec', fontSize: 20 }}>{m.icon}</span>
              </div>
              <span style={{ fontSize: 11, color: '#25f459', background: 'rgba(37,244,89,0.1)', padding: '3px 8px', borderRadius: 99, border: '1px solid rgba(37,244,89,0.2)', fontWeight: 600 }}>{m.change}</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: 'white', marginBottom: 4 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Active return timeline */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Latest Return Progress</h3>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>
              <span style={{ fontFamily: 'monospace', color: '#13daec' }}>RT-8821</span> — Laptop Pro 15″
            </p>
          </div>
          <span className="badge badge-cyan">In Transit</span>
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {TIMELINE_STEPS.map((step, i) => {
            const done = i <= 2;
            const active = i === 2;
            return (
              <React.Fragment key={step}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: done ? (active ? 'rgba(19,218,236,0.2)' : 'rgba(19,218,236,0.15)') : 'rgba(255,255,255,0.06)',
                    border: done ? `2px solid ${active ? '#13daec' : 'rgba(19,218,236,0.5)'}` : '2px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: active ? '0 0 12px rgba(19,218,236,0.4)' : 'none',
                  }}>
                    {done
                      ? <span className="material-icons-round" style={{ fontSize: 14, color: active ? '#13daec' : 'rgba(19,218,236,0.7)' }}>{active ? 'local_shipping' : 'check'}</span>
                      : <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>{i + 1}</span>
                    }
                  </div>
                  <span style={{ fontSize: 10, color: done ? (active ? '#13daec' : 'rgba(255,255,255,0.5)') : 'rgba(255,255,255,0.25)', marginTop: 8, textAlign: 'center', fontWeight: active ? 600 : 400 }}>{step}</span>
                </div>
                {i < TIMELINE_STEPS.length - 1 && (
                  <div style={{ flex: 0.4, height: 2, background: i < 2 ? 'rgba(19,218,236,0.4)' : 'rgba(255,255,255,0.08)', marginBottom: 22 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Recent returns */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>My Recent Returns</h3>
          <button className="liquid-btn" onClick={() => navigate('/customer/returns')} style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12 }}>View All</button>
        </div>
        <table className="glass-table">
          <thead><tr>{['Return ID','Product','Date','Status'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {myReturns.map(r => (
              <tr key={r.id}>
                <td><span style={{ fontFamily: 'monospace', color: '#13daec', fontSize: 12 }}>{r.id}</span></td>
                <td>{r.product}</td>
                <td style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{r.date}</td>
                <td><span className={`badge ${statusColor(r.status)}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}