import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { repairTasks, pickups } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const PRIORITY_BADGE = { High: 'badge-red', Medium: 'badge-yellow', Low: 'badge-gray' };
const TASK_STATUS_BADGE = { 'In Progress': 'badge-cyan', Queued: 'badge-yellow', Completed: 'badge-green' };

export default function PartnerDashboard() {
  const navigate = useNavigate();

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Service Dashboard</h1>
          <p className="page-subtitle">GreenFix Solutions — Partner Portal</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => navigate('/partner/repair')} className="liquid-btn" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-icons-round" style={{ fontSize: 16 }}>build</span> Repair Queue
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Open Repairs',     value: '4',    icon: 'build',          color: '#13daec' },
          { label: 'Pickups Today',    value: '3',    icon: 'local_shipping', color: '#25f459' },
          { label: 'Completed Today',  value: '7',    icon: 'check_circle',   color: '#34d399' },
          { label: 'SLA Compliance',   value: '97%',  icon: 'speed',          color: '#facc15' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <span className="material-icons-round" style={{ fontSize: 24, color: k.color, marginBottom: 12, display: 'block' }}>{k.icon}</span>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'white', marginBottom: 2 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 fade-in fade-in-delay-2">
        {/* Repair tasks */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Repair Queue</h3>
            <button onClick={() => navigate('/partner/repair')} style={{ fontSize: 12, color: '#13daec', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>View all →</button>
          </div>
          {repairTasks.slice(0, 4).map(t => (
            <div key={t.id} style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.item}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{t.issue} · Due: {t.due}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <span className={`badge ${PRIORITY_BADGE[t.priority]}`} style={{ fontSize: 10 }}>{t.priority}</span>
                <span className={`badge ${TASK_STATUS_BADGE[t.status]}`} style={{ fontSize: 10 }}>{t.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pickups */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Today's Pickups</h3>
            <button onClick={() => navigate('/partner/pickups')} style={{ fontSize: 12, color: '#13daec', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>View all →</button>
          </div>
          {pickups.map(p => (
            <div key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'white' }}>{p.customer}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{p.slot} · {p.item}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>{p.address}</div>
                </div>
                <span className={`badge ${p.status === 'In Route' ? 'badge-cyan' : p.status === 'Confirmed' ? 'badge-green' : 'badge-yellow'}`} style={{ fontSize: 10 }}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}