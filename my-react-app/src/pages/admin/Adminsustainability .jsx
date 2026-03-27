import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { esgData } from '../../data/mockData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function EsgCard({ icon, label, value, sub, color = '#25f459' }) {
  return (
    <div className="glass-card" style={{ borderRadius: 14, padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `${color}18`, filter: 'blur(16px)', pointerEvents: 'none' }} />
      <span className="material-icons-round" style={{ fontSize: 28, color, marginBottom: 12, display: 'block' }}>{icon}</span>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'white', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{sub}</div>}
    </div>
  );
}

export default function AdminSustainability() {
  const score = esgData.ecoScore;
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (score / 100) * circumference;

  return (
    <PageLayout accentColor="#25f459">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Sustainability & ESG</h1>
          <p className="page-subtitle">Environmental, social & governance performance metrics</p>
        </div>
        <button className="liquid-btn liquid-btn-green" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> ESG Report
        </button>
      </div>

      {/* ESG Score + key metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 24, marginBottom: 28 }} className="fade-in fade-in-delay-1">
        {/* Score gauge */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ marginBottom: 12 }}>
            <svg width={130} height={130} viewBox="0 0 130 130">
              <circle cx="65" cy="65" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
              <circle cx="65" cy="65" r="52" fill="none" stroke="#25f459" strokeWidth="10"
                strokeDasharray={circumference} strokeDashoffset={offset}
                strokeLinecap="round" transform="rotate(-90 65 65)" />
              <text x="65" y="60" textAnchor="middle" fill="white" fontSize="24" fontWeight="700" fontFamily="Inter">{score}</text>
              <text x="65" y="78" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="Inter">/100</text>
            </svg>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'white', textAlign: 'center' }}>Eco Score</div>
          <span className="badge badge-green" style={{ marginTop: 8 }}>Excellent</span>
        </div>

        <div className="grid-3">
          <EsgCard icon="co2" label="CO₂ Saved" value={esgData.co2Saved} sub="This fiscal year" color="#25f459" />
          <EsgCard icon="build_circle" label="Items Refurbished" value={esgData.itemsRefurbed.toLocaleString()} sub="vs. landfill disposal" color="#13daec" />
          <EsgCard icon="delete_sweep" label="Landfill Diverted" value={esgData.landfillDiverted} sub="Diversion rate" color="#fb923c" />
        </div>
      </div>

      {/* Carbon savings chart */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 24, marginBottom: 24 }}>
        <div style={{ marginBottom: 18 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Monthly CO₂ Savings (tonnes)</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Cumulative carbon saved through returns processing</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={esgData.monthlyCarbon}>
            <defs>
              <linearGradient id="esgGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#25f459" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#25f459" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#1a2e20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 12 }} />
            <Area type="monotone" dataKey="saved" stroke="#25f459" strokeWidth={2} fill="url(#esgGrad)" name="Tonnes CO₂" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Impact breakdown */}
      <div className="grid-3 fade-in fade-in-delay-3">
        {[
          { icon: 'water_drop', label: 'Water Saved', value: '2.8M L', color: '#60a5fa', pct: 72 },
          { icon: 'bolt',       label: 'Energy Saved', value: '148 MWh', color: '#facc15', pct: 58 },
          { icon: 'recycling',  label: 'Materials Recovered', value: '94 tons', color: '#34d399', pct: 84 },
        ].map(m => (
          <div key={m.label} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <span className="material-icons-round" style={{ fontSize: 24, color: m.color, marginBottom: 12, display: 'block' }}>{m.icon}</span>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 4 }}>{m.value}</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 14 }}>{m.label}</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${m.pct}%`, background: m.color }} />
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>{m.pct}% of annual target</div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}