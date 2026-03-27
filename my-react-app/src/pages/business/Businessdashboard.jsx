import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { returns, statusColor, weeklyReturns } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function BusinessDashboard() {
  const myReturns = returns.slice(0, 5);

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Business Dashboard</h1>
          <p className="page-subtitle">Manage your organization's returns and logistics</p>
        </div>
        <button className="liquid-btn" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>add</span> Initiate Return
        </button>
      </div>

      {/* KPIs */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Open Returns',     value: '12',       icon: 'inventory_2',    color: 'cyan'   },
          { label: 'Pending Approval', value: '4',        icon: 'pending_actions',color: 'yellow' },
          { label: 'Total Value',      value: '₹1.8L',    icon: 'attach_money',   color: 'green'  },
          { label: 'Avg Resolution',   value: '3.2 days', icon: 'timer',          color: 'orange' },
        ].map((k, i) => {
          const colorMap = { cyan: '#13daec', yellow: '#facc15', green: '#25f459', orange: '#fb923c' };
          return (
            <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <span className="material-icons-round" style={{ fontSize: 22, color: colorMap[k.color], opacity: 0.8 }}>{k.icon}</span>
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: 'white' }}>{k.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid-2 fade-in fade-in-delay-2" style={{ marginBottom: 28 }}>
        {/* Returns chart */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Returns This Week</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Daily return volume from your account</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyReturns} barSize={16}>
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              <Bar dataKey="returns" fill="rgba(19,218,236,0.55)" radius={[4,4,0,0]} name="Returns" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status summary */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 18 }}>Status Summary</h3>
          {[
            { label: 'Pending',    count: 4,  pct: 33, color: '#facc15' },
            { label: 'In Transit', count: 3,  pct: 25, color: '#13daec' },
            { label: 'Inspection', count: 2,  pct: 17, color: '#fb923c' },
            { label: 'Completed',  count: 3,  pct: 25, color: '#25f459' },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>{s.label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: s.color }}>{s.count} returns</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${s.pct}%`, background: s.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent table */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Recent Returns</h3>
          <button className="liquid-btn" style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12 }}>View All</button>
        </div>
        <table className="glass-table">
          <thead><tr>{['Return ID','Product','Date','Reason','Status'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {myReturns.map(r => (
              <tr key={r.id}>
                <td><span style={{ fontFamily: 'monospace', color: '#13daec', fontSize: 12 }}>{r.id}</span></td>
                <td>{r.product}</td>
                <td style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{r.date}</td>
                <td style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{r.reason}</td>
                <td><span className={`badge ${statusColor(r.status)}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}