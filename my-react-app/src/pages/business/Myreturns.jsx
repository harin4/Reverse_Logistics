import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { returns, statusColor } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function MyReturns() {
  const navigate = useNavigate();
  const [active, setActive] = useState(null);

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">My Returns</h1>
          <p className="page-subtitle">Track and manage all your return requests</p>
        </div>
        <button className="liquid-btn" onClick={() => navigate('/customer/initiate')}
          style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="material-icons-round" style={{ fontSize: 16 }}>add</span> New Return
        </button>
      </div>

      {/* Returns list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="fade-in fade-in-delay-1">
        {returns.map((r, i) => (
          <div key={r.id} className="glass-card" style={{ borderRadius: 14, padding: 20, cursor: 'pointer', border: active === i ? '1px solid rgba(19,218,236,0.35)' : undefined }}
            onClick={() => setActive(active === i ? null : i)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(19,218,236,0.1)', border: '1px solid rgba(19,218,236,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span className="material-icons-round" style={{ color: '#13daec', fontSize: 20 }}>inventory_2</span>
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'white', fontSize: 14 }}>{r.product}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                    <span style={{ fontFamily: 'monospace', color: '#13daec' }}>{r.id}</span> · {r.date}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{r.reason}</span>
                <span className={`badge ${statusColor(r.status)}`}>{r.status}</span>
                <span className="material-icons-round" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 18, transition: 'transform 0.2s', transform: active === i ? 'rotate(180deg)' : 'none' }}>expand_more</span>
              </div>
            </div>

            {/* Expanded detail */}
            {active === i && (
              <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 16 }}>
                  {[
                    { label: 'Hub',     value: r.hub },
                    { label: 'Value',   value: `₹${r.value.toLocaleString()}` },
                    { label: 'Reason',  value: r.reason },
                    { label: 'Status',  value: r.status },
                  ].map(d => (
                    <div key={d.label}>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{d.label}</div>
                      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{d.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={e => { e.stopPropagation(); navigate('/customer/tracking'); }}
                    style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(19,218,236,0.1)', border: '1px solid rgba(19,218,236,0.25)', color: '#13daec', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="material-icons-round" style={{ fontSize: 14 }}>location_on</span> Track Pickup
                  </button>
                  <button onClick={e => { e.stopPropagation(); navigate('/customer/refunds'); }}
                    style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="material-icons-round" style={{ fontSize: 14 }}>payments</span> Refund Status
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}