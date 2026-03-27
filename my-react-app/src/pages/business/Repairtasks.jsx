import React, { useState } from 'react';
import PageLayout from "../../components/layout/PageLayout";
import { repairTasks } from '../../data/mockData';

const PRIORITY_BADGE = { High: 'badge-red', Medium: 'badge-yellow', Low: 'badge-gray' };
const STATUS_BADGE    = { 'In Progress': 'badge-cyan', Queued: 'badge-yellow', Completed: 'badge-green' };

export default function RepairTasks() {
  const [tasks, setTasks] = useState(repairTasks);
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, status } : t));
    setSelected(null);
  };

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Repair Tasks</h1>
          <p className="page-subtitle">Manage your active and queued repair jobs</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { label: 'All Tasks',   value: tasks.length,                      color: '#13daec' },
            { label: 'In Progress', value: tasks.filter(t=>t.status==='In Progress').length, color: '#60a5fa' },
            { label: 'Queued',      value: tasks.filter(t=>t.status==='Queued').length,      color: '#facc15' },
            { label: 'Done',        value: tasks.filter(t=>t.status==='Completed').length,   color: '#25f459' },
          ].map(s => (
            <div key={s.label} style={{ padding: '6px 14px', borderRadius: 9, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Task cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="fade-in fade-in-delay-1">
        {tasks.map(t => (
          <div key={t.id} className="glass-card" style={{ borderRadius: 14, padding: 20, cursor: 'pointer', border: selected === t.id ? '1px solid rgba(19,218,236,0.35)' : undefined }}
            onClick={() => setSelected(selected === t.id ? null : t.id)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: t.status === 'Completed' ? 'rgba(37,244,89,0.1)' : 'rgba(19,218,236,0.1)', border: `1px solid ${t.status === 'Completed' ? 'rgba(37,244,89,0.2)' : 'rgba(19,218,236,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="material-icons-round" style={{ fontSize: 20, color: t.status === 'Completed' ? '#25f459' : '#13daec' }}>
                    {t.status === 'Completed' ? 'check_circle' : 'build'}
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>{t.item}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>
                    <span style={{ fontFamily: 'monospace', color: 'rgba(19,218,236,0.7)', fontSize: 11 }}>{t.id}</span>
                    <span style={{ margin: '0 6px' }}>·</span>
                    {t.issue}
                    <span style={{ margin: '0 6px' }}>·</span>
                    Assigned: {t.assigned}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Due: {t.due}</span>
                <span className={`badge ${PRIORITY_BADGE[t.priority]}`}>{t.priority}</span>
                <span className={`badge ${STATUS_BADGE[t.status]}`}>{t.status}</span>
              </div>
            </div>

            {selected === t.id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10 }}>
                {t.status !== 'In Progress' && (
                  <button onClick={e => { e.stopPropagation(); updateStatus(t.id, 'In Progress'); }} className="liquid-btn" style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12 }}>
                    Start Repair
                  </button>
                )}
                {t.status !== 'Completed' && (
                  <button onClick={e => { e.stopPropagation(); updateStatus(t.id, 'Completed'); }} style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(37,244,89,0.1)', border: '1px solid rgba(37,244,89,0.25)', color: '#25f459', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>
                    Mark Complete
                  </button>
                )}
                <button onClick={e => e.stopPropagation()} style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>
                  View Details
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}