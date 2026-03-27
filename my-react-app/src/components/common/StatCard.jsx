import React from 'react';

const COLOR_MAP = {
  cyan:    { text: '#13daec', glow: 'rgba(19,218,236,0.15)'  },
  green:   { text: '#25f459', glow: 'rgba(37,244,89,0.15)'   },
  blue:    { text: '#60a5fa', glow: 'rgba(96,165,250,0.15)'  },
  yellow:  { text: '#facc15', glow: 'rgba(250,204,21,0.15)'  },
  orange:  { text: '#fb923c', glow: 'rgba(251,146,60,0.15)'  },
  emerald: { text: '#34d399', glow: 'rgba(52,211,153,0.15)'  },
};

export default function StatCard({ label, value, unit, change, up, icon, color = 'cyan', mini }) {
  const c = COLOR_MAP[color] || COLOR_MAP.cyan;
  return (
    <div className="glass-card fade-in" style={{ borderRadius: 14, padding: 22, position: 'relative', overflow: 'hidden' }}>
      {/* Background glow blob */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: c.glow, filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{
          padding: '8px', borderRadius: 9,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <span className="material-icons-round" style={{ color: c.text, fontSize: 20 }}>{icon}</span>
        </div>
        {change && (
          <span style={{
            display: 'flex', alignItems: 'center', gap: 3,
            fontSize: 11, fontWeight: 600,
            color: up ? '#25f459' : '#f87171',
            background: up ? 'rgba(37,244,89,0.1)' : 'rgba(248,113,113,0.1)',
            padding: '3px 8px', borderRadius: 99,
            border: `1px solid ${up ? 'rgba(37,244,89,0.2)' : 'rgba(248,113,113,0.2)'}`,
          }}>
            <span className="material-icons-round" style={{ fontSize: 12 }}>{up ? 'trending_up' : 'trending_down'}</span>
            {change}
          </span>
        )}
      </div>

      <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
        <span style={{ fontSize: mini ? 24 : 30, fontWeight: 700, color: 'white', lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{unit}</span>}
      </div>

      {/* Mini bar chart decoration */}
      {!mini && (
        <div className="mini-bar-chart" style={{ marginTop: 14 }}>
          {[30, 55, 40, 75, 60, 90].map((h, i) => (
            <div key={i} className="mini-bar" style={{
              height: `${h}%`,
              background: i === 5 ? c.text : `${c.text}${Math.round(20 + i * 10).toString(16)}`,
              boxShadow: i === 5 ? `0 0 8px ${c.glow}` : 'none',
            }} />
          ))}
        </div>
      )}
    </div>
  );
}