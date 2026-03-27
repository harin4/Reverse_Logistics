import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { weeklyReturns, monthlyTrend, categoryBreakdown } from '../../data/mockData';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PIE_COLORS = ['#13daec','#25f459','#60a5fa','#fb923c'];

export default function BusinessAnalytics() {
  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Analytics & Reports</h1>
          <p className="page-subtitle">Detailed performance insights for your account</p>
        </div>
        <button className="liquid-btn" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> Export
        </button>
      </div>

      <div className="grid-3 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Return Rate',     value: '4.2%',   sub: 'of total orders', color: '#13daec' },
          { label: 'Avg Resolution',  value: '3.2d',   sub: 'industry avg: 5.1d', color: '#25f459' },
          { label: 'Customer Sat.',   value: '4.7/5',  sub: 'based on 142 reviews', color: '#facc15' },
        ].map((k,i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: k.color, marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 fade-in fade-in-delay-2" style={{ marginBottom: 28 }}>
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Monthly Volume Trend</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Returns volume over last 6 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="biz" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#13daec" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#13daec" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#13daec" strokeWidth={2} fill="url(#biz)" name="Returns" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Category Breakdown</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Returns by product category</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={0}>
                  {categoryBreakdown.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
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

      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Weekly Return Pattern</h3>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 18 }}>Returns vs resolved by day of week</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyReturns} barSize={14} barGap={4}>
            <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
            <Bar dataKey="returns"  fill="rgba(19,218,236,0.45)"  radius={[4,4,0,0]} name="Returns" />
            <Bar dataKey="resolved" fill="rgba(37,244,89,0.65)"   radius={[4,4,0,0]} name="Resolved" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </PageLayout>
  );
}