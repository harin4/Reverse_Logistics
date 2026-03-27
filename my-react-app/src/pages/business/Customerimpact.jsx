import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { esgData } from '../../data/mockData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function CustomerImpact() {
  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">My Impact</h1>
          <p className="page-subtitle">Your contribution to a greener planet through responsible returns</p>
        </div>
      </div>

      {/* Hero eco score */}
      <div className="glass-card fade-in fade-in-delay-1" style={{ borderRadius: 14, padding: 28, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center' }}>
          <svg width={110} height={110} viewBox="0 0 110 110">
            <circle cx="55" cy="55" r="44" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
            <circle cx="55" cy="55" r="44" fill="none" stroke="#13daec" strokeWidth="9"
              strokeDasharray={2 * Math.PI * 44}
              strokeDashoffset={2 * Math.PI * 44 * (1 - 0.78)}
              strokeLinecap="round" transform="rotate(-90 55 55)" />
            <text x="55" y="50" textAnchor="middle" fill="white" fontSize="20" fontWeight="700" fontFamily="Inter">78</text>
            <text x="55" y="66" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="Inter">ECO SCORE</text>
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'white', marginBottom: 8 }}>Great Impact, Jordan! 🌱</h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 16, lineHeight: 1.6 }}>
            Your responsible returns have diverted 12 kg of electronics from landfill and saved 8.4 kg of CO₂ this year.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['Eco Warrior', 'Zero Waste', 'Green Champion'].map(b => (
              <span key={b} className="badge badge-green">{b}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Eco Points', value: '1,340', color: '#13daec' },
            { label: 'Next Reward', value: 'at 1,500', color: 'rgba(255,255,255,0.45)' },
          ].map(k => (
            <div key={k.label} style={{ textAlign: 'center', padding: '12px 20px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: k.color }}>{k.value}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Impact metrics */}
      <div className="grid-3 fade-in fade-in-delay-2" style={{ marginBottom: 24 }}>
        {[
          { icon: 'co2',          label: 'CO₂ Avoided',       value: '8.4 kg',    sub: 'Equivalent to 40km driving',   color: '#25f459' },
          { icon: 'delete_sweep', label: 'Landfill Diverted',  value: '12 items',  sub: 'Electronics given new life',    color: '#13daec' },
          { icon: 'water_drop',   label: 'Water Saved',        value: '320 L',     sub: 'Through responsible recycling', color: '#60a5fa' },
        ].map((m, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <span className="material-icons-round" style={{ fontSize: 26, color: m.color, marginBottom: 10, display: 'block' }}>{m.icon}</span>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'white', marginBottom: 4 }}>{m.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly trend */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>CO₂ Savings Over Time</h3>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Your cumulative carbon impact per month</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={esgData.monthlyCarbon}>
            <defs>
              <linearGradient id="impactGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#13daec" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#13daec" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#102022', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
            <Area type="monotone" dataKey="saved" stroke="#13daec" strokeWidth={2} fill="url(#impactGrad)" name="CO₂ kg saved" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </PageLayout>
  );
}