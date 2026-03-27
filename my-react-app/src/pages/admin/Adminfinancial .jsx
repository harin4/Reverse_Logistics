import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { financialData, monthlyTrend } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AdminFinancial() {
  return (
    <PageLayout accentColor="#25f459">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Financial Recovery</h1>
          <p className="page-subtitle">Asset recovery value and refund management</p>
        </div>
        <button className="liquid-btn liquid-btn-green" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> Financial Report
        </button>
      </div>

      {/* KPI row */}
      <div className="grid-4 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Recovered',  value: financialData.totalRecovered, icon: 'account_balance', color: '#25f459' },
          { label: 'Avg Recovery',     value: financialData.avgRecovery,    icon: 'trending_up',     color: '#13daec' },
          { label: 'Pending Refunds',  value: financialData.pendingRefunds, icon: 'pending',         color: '#facc15' },
          { label: 'Recovery Rate',    value: `${financialData.recoveryRate}%`, icon: 'donut_large', color: '#fb923c' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -16, right: -16, width: 64, height: 64, borderRadius: '50%', background: `${k.color}18`, filter: 'blur(12px)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ padding: 8, borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="material-icons-round" style={{ color: k.color, fontSize: 20 }}>{k.icon}</span>
              </div>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{k.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: 'white' }}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 fade-in fade-in-delay-2">
        {/* Monthly trend */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Monthly Recovery Trend</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Value recovered per month (₹ thousands)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyTrend} barSize={20}>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#1a2e20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} formatter={v => [`₹${v.toLocaleString()}`, 'Value']} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {monthlyTrend.map((_, i) => (
                  <Cell key={i} fill={i === monthlyTrend.length - 1 ? '#25f459' : 'rgba(37,244,89,0.4)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* By category */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Recovery by Category</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Recovered vs. total value (₹ lakhs)</p>
          {financialData.byCategory.map((c, i) => {
            const pct = Math.round((c.recovered / c.total) * 100);
            const colors = ['#13daec', '#25f459', '#60a5fa', '#fb923c'];
            return (
              <div key={i} style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{c.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: colors[i] }}>₹{c.recovered}L / ₹{c.total}L</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: colors[i] }} />
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>{pct}% recovery rate</div>
              </div>
            );
          })}
        </div>
      </div>
    </PageLayout>
  );
}