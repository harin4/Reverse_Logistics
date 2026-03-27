import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';

const ITEMS = [
  { id: 'INS-0441', product: 'Laptop Pro 15"',       returnId: 'RT-8821', condition: null },
  { id: 'INS-0440', product: 'Wireless Headphones',   returnId: 'RT-8820', condition: 'B' },
  { id: 'INS-0439', product: 'Smart TV 55"',          returnId: 'RT-8819', condition: null },
];

const GRADES = [
  { grade: 'A', label: 'Like New',        color: '#25f459', desc: 'No visible wear, fully functional' },
  { grade: 'B', label: 'Good Condition',  color: '#13daec', desc: 'Minor wear, fully functional' },
  { grade: 'C', label: 'Fair',            color: '#facc15', desc: 'Visible wear, needs minor repair' },
  { grade: 'D', label: 'Poor / Scrap',    color: '#f87171', desc: 'Major defects, for parts or recycling' },
];

export default function ProductInspection() {
  const [items, setItems] = useState(ITEMS);
  const [active, setActive] = useState(0);

  const setGrade = (grade) => {
    setItems(prev => prev.map((it, i) => i === active ? { ...it, condition: grade } : it));
  };

  const current = items[active];

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Product Inspection</h1>
          <p className="page-subtitle">Grade returned items for refurbishment or recycling</p>
        </div>
      </div>

      <div className="grid-2 fade-in fade-in-delay-1">
        {/* Item list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Items for Inspection</div>
          {items.map((item, i) => (
            <div key={item.id} onClick={() => setActive(i)} className="glass-card" style={{
              borderRadius: 12, padding: 16, cursor: 'pointer',
              border: active === i ? '1px solid rgba(19,218,236,0.4)' : undefined,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>{item.product}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                    <span style={{ fontFamily: 'monospace', color: 'rgba(19,218,236,0.7)' }}>{item.id}</span> · {item.returnId}
                  </div>
                </div>
                {item.condition
                  ? <span style={{ width: 28, height: 28, borderRadius: '50%', background: GRADES.find(g=>g.grade===item.condition)?.color + '22', border: `2px solid ${GRADES.find(g=>g.grade===item.condition)?.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: GRADES.find(g=>g.grade===item.condition)?.color }}>{item.condition}</span>
                  : <span className="badge badge-yellow">Pending</span>
                }
              </div>
            </div>
          ))}
        </div>

        {/* Grading panel */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Grade: {current.product}</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Select the condition grade after physical inspection</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {GRADES.map(g => (
              <div key={g.grade} onClick={() => setGrade(g.grade)} style={{
                padding: '14px 18px', borderRadius: 10, cursor: 'pointer',
                background: current.condition === g.grade ? `${g.color}10` : 'rgba(255,255,255,0.03)',
                border: current.condition === g.grade ? `1px solid ${g.color}55` : '1px solid rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.2s',
              }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${g.color}18`, border: `2px solid ${g.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: g.color, flexShrink: 0 }}>{g.grade}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: current.condition === g.grade ? g.color : 'rgba(255,255,255,0.8)' }}>{g.label}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{g.desc}</div>
                </div>
                {current.condition === g.grade && <span className="material-icons-round" style={{ marginLeft: 'auto', color: g.color, fontSize: 18 }}>check_circle</span>}
              </div>
            ))}
          </div>

          <button disabled={!current.condition} className="liquid-btn" style={{ width: '100%', padding: '11px', borderRadius: 10, fontSize: 13, opacity: current.condition ? 1 : 0.4, cursor: current.condition ? 'pointer' : 'not-allowed' }}>
            Submit Inspection Report
          </button>
        </div>
      </div>
    </PageLayout>
  );
}