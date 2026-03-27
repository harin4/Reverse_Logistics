import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import StatCard from '../../components/common/StatCard';
import { adminMetrics, weeklyReturns, returns, statusColor, categoryBreakdown } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PIE_COLORS = ['#13daec', '#25f459', '#60a5fa', '#fb923c'];

export default function AdminDashboard() {
  return (
    <PageLayout accentColor="#25f459">
      {/* Header */}
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-subtitle">Real-time metrics for global reverse logistics operations</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="glass" style={{ padding: '9px 18px', borderRadius: 9, cursor: 'pointer', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-icons-round" style={{ fontSize: 16 }}>filter_list</span> Filter
          </button>
          <button className="liquid-btn liquid-btn-green" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> Export
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {adminMetrics.map((m, i) => <StatCard key={i} {...m} />)}
      </div>

      {/* Charts row */}
      <div className="grid-2 fade-in fade-in-delay-2" style={{ marginBottom: 28 }}>
        {/* Weekly returns chart */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Weekly Returns vs Resolved</h3>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>This week's processing performance</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyReturns} barSize={14} barGap={4}>
              <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#1a2e20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              <Bar dataKey="returns"  fill="rgba(19,218,236,0.4)"  radius={[4,4,0,0]} name="Returns" />
              <Bar dataKey="resolved" fill="rgba(37,244,89,0.7)"   radius={[4,4,0,0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            {[{ label: 'Returns', color: '#13daec' }, { label: 'Resolved', color: '#25f459' }].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} /> {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Category Pie */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Returns by Category</h3>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Distribution this month</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                  {categoryBreakdown.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a2e20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {categoryBreakdown.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[i] }} />
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{c.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: PIE_COLORS[i] }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Returns Table */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Recent Return Requests</h3>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Latest 8 entries across all hubs</p>
          </div>
          <button className="liquid-btn" style={{ padding: '7px 14px', borderRadius: 8, fontSize: 12 }}>View All</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="glass-table">
            <thead>
              <tr>
                {['Return ID', 'Product', 'Customer', 'Hub', 'Date', 'Value', 'Status'].map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {returns.map(r => (
                <tr key={r.id}>
                  <td><span style={{ fontFamily: 'monospace', color: '#13daec', fontSize: 12 }}>{r.id}</span></td>
                  <td>{r.product}</td>
                  <td style={{ color: 'rgba(255,255,255,0.7)' }}>{r.customer}</td>
                  <td style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>{r.hub}</td>
                  <td style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{r.date}</td>
                  <td style={{ fontWeight: 600 }}>₹{r.value.toLocaleString()}</td>
                  <td><span className={`badge ${statusColor(r.status)}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageLayout>
  );
}