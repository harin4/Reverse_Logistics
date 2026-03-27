import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { weeklyReturns, monthlyTrend } from '../../data/mockData';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function LogisticsAnalytics() {
  return (
    <PageLayout accentColor="#fb923c">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Logistics Analytics</h1>
          <p className="page-subtitle">Performance insights and operational metrics</p>
        </div>
        <button style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, background: 'rgba(251,146,60,0.15)', border: '1px solid rgba(251,146,60,0.3)', color: '#fb923c', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> Export
        </button>
      </div>

      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'On-Time Rate',    value: '94.2%', color: '#25f459' },
          { label: 'Avg Transit',     value: '1.8 days', color: '#13daec' },
          { label: 'Utilization',     value: '70%',   color: '#fb923c' },
          { label: 'Cost per Unit',   value: '₹84',   color: '#facc15' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: k.color, marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 fade-in fade-in-delay-2" style={{ marginBottom: 24 }}>
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Monthly Shipment Volume</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Shipments processed per month</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="logGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#fb923c" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#fb923c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#fb923c" strokeWidth={2} fill="url(#logGrad)" name="Shipments" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Weekly Pickup Volume</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Daily pickup completions this week</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyReturns} barSize={18}>
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              <Bar dataKey="resolved" fill="rgba(251,146,60,0.55)" radius={[4,4,0,0]} name="Completed Pickups" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SLA table by carrier */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 18 }}>Carrier SLA Performance</h3>
        <table className="glass-table">
          <thead><tr>{['Carrier','Shipments','On-Time','Avg Days','SLA Score'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {[
              { carrier: 'FastLogix Express',  shipments: 318, onTime: '96%', avg: '1.4d', sla: 96 },
              { carrier: 'SecureShip Co.',     shipments: 190, onTime: '91%', avg: '2.1d', sla: 91 },
              { carrier: 'QuickCourier India', shipments: 54,  onTime: '82%', avg: '2.8d', sla: 82 },
            ].map(r => (
              <tr key={r.carrier}>
                <td style={{ fontWeight: 500 }}>{r.carrier}</td>
                <td style={{ fontWeight: 600 }}>{r.shipments}</td>
                <td style={{ color: '#25f459', fontWeight: 600 }}>{r.onTime}</td>
                <td style={{ color: 'rgba(255,255,255,0.6)' }}>{r.avg}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 70 }}>
                      <div className="progress-fill" style={{ width: `${r.sla}%`, background: r.sla >= 90 ? '#25f459' : '#facc15' }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: r.sla >= 90 ? '#25f459' : '#facc15' }}>{r.sla}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}