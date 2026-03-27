import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { partners } from '../../data/mockData';

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 1 }}>
      {[1,2,3,4,5].map(s=>(
        <span key={s} className="material-icons-round" style={{ fontSize: 13, color: s <= Math.round(rating) ? '#facc15' : 'rgba(255,255,255,0.12)' }}>star</span>
      ))}
    </div>
  );
}

export default function LogisticsPerformance() {
  return (
    <PageLayout accentColor="#fb923c">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Partner Performance</h1>
          <p className="page-subtitle">Evaluate logistics and service partner KPIs</p>
        </div>
      </div>

      {/* Top performers */}
      <div className="grid-3 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {partners.filter(p=>p.status==='Active').sort((a,b)=>b.rating-a.rating).slice(0,3).map((p, i) => (
          <div key={p.id} className="glass-card" style={{ borderRadius: 14, padding: 22, position: 'relative', border: i === 0 ? '1px solid rgba(250,204,21,0.25)' : undefined }}>
            {i === 0 && <span className="material-icons-round" style={{ position: 'absolute', top: 14, right: 14, fontSize: 20, color: '#facc15' }}>emoji_events</span>}
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>#{i + 1} Top Performer</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'white', marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 12 }}>{p.type} · {p.city}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Stars rating={p.rating} />
              <span style={{ fontSize: 18, fontWeight: 700, color: '#facc15' }}>{p.rating}</span>
            </div>
            <div style={{ marginTop: 14 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${p.sla}%`, background: '#fb923c' }} />
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{p.sla}% SLA · {p.tasks} tasks</div>
            </div>
          </div>
        ))}
      </div>

      {/* All partners table */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 22 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 18 }}>All Partner Scorecard</h3>
        <table className="glass-table">
          <thead><tr>{['Partner','Type','Tasks','Rating','SLA','Status','Score'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {partners.sort((a,b) => b.sla - a.sla).map(p => {
              const score = Math.round((p.rating / 5 * 50) + (p.sla / 100 * 50));
              return (
                <tr key={p.id}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{p.city}</div>
                  </td>
                  <td><span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>{p.type}</span></td>
                  <td style={{ fontWeight: 600 }}>{p.tasks}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Stars rating={p.rating} />
                      <span style={{ fontSize: 12, color: '#facc15', fontWeight: 600 }}>{p.rating}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{ width: `${p.sla}%`, background: p.sla>=90?'#25f459':p.sla>=80?'#facc15':'#f87171' }} />
                      </div>
                      <span style={{ fontSize: 12 }}>{p.sla}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${p.status==='Active'?'badge-green':'badge-gray'}`}>{p.status}</span></td>
                  <td>
                    <span style={{ fontSize: 14, fontWeight: 700, color: score>=90?'#25f459':score>=75?'#facc15':'#f87171' }}>{score}</span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginLeft: 3 }}>/100</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}