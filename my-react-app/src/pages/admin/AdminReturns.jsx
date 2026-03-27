import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { returns, statusColor } from '../../data/mockData';

export default function AdminReturns() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const statuses = ['All', 'Pending', 'Approved', 'In Transit', 'Inspection', 'Completed', 'Refunded'];
  const filtered = returns.filter(r =>
    (statusFilter === 'All' || r.status === statusFilter) &&
    (r.product.toLowerCase().includes(search.toLowerCase()) ||
     r.id.toLowerCase().includes(search.toLowerCase()) ||
     r.customer.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <PageLayout accentColor="#25f459">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Return Requests</h1>
          <p className="page-subtitle">Manage and track all return requests globally</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="glass" style={{ padding: '9px 18px', borderRadius: 9, cursor: 'pointer', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-icons-round" style={{ fontSize: 16 }}>download</span> Export CSV
          </button>
          <button className="liquid-btn liquid-btn-green" style={{ padding: '9px 18px', borderRadius: 9, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-icons-round" style={{ fontSize: 16 }}>add</span> New Return
          </button>
        </div>
      </div>

      {/* Summary badges */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }} className="fade-in fade-in-delay-1">
        {[
          { label: 'Total', value: returns.length, color: '#13daec' },
          { label: 'Pending', value: returns.filter(r => r.status === 'Pending').length, color: '#facc15' },
          { label: 'In Transit', value: returns.filter(r => r.status === 'In Transit').length, color: '#60a5fa' },
          { label: 'Completed', value: returns.filter(r => r.status === 'Completed').length, color: '#25f459' },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ borderRadius: 10, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 18, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <span className="material-icons-round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)', fontSize: 18, pointerEvents: 'none' }}>search</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search returns…" className="glass-input" style={{ paddingLeft: 40 }} />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {statuses.map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} style={{
                padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit',
                background: statusFilter === s ? 'rgba(37,244,89,0.12)' : 'rgba(255,255,255,0.04)',
                border: statusFilter === s ? '1px solid rgba(37,244,89,0.3)' : '1px solid rgba(255,255,255,0.07)',
                color: statusFilter === s ? '#25f459' : 'rgba(255,255,255,0.5)',
              }}>{s}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card fade-in fade-in-delay-3" style={{ borderRadius: 14, padding: 22 }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="glass-table">
            <thead>
              <tr>{['Return ID','Product','Customer','Hub','Date','Reason','Value','Status','Action'].map(h=><th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td><span style={{ fontFamily: 'monospace', color: '#13daec', fontSize: 12 }}>{r.id}</span></td>
                  <td style={{ fontWeight: 500 }}>{r.product}</td>
                  <td style={{ color: 'rgba(255,255,255,0.7)' }}>{r.customer}</td>
                  <td style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{r.hub}</td>
                  <td style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{r.date}</td>
                  <td style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{r.reason}</td>
                  <td style={{ fontWeight: 600, color: '#25f459' }}>₹{r.value.toLocaleString()}</td>
                  <td><span className={`badge ${statusColor(r.status)}`}>{r.status}</span></td>
                  <td>
                    <button style={{ padding: '5px 12px', borderRadius: 6, background: 'rgba(19,218,236,0.1)', border: '1px solid rgba(19,218,236,0.2)', color: '#13daec', cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 48, color: 'rgba(255,255,255,0.3)' }}>
              <span className="material-icons-round" style={{ fontSize: 36, display: 'block', marginBottom: 8 }}>inbox</span>
              No returns match your search.
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}