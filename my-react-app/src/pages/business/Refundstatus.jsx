import React from 'react';
import PageLayout from '../../components/layout/PageLayout';

const REFUNDS = [
  { id: 'RF-2201', returnId: 'RT-8818', product: 'Coffee Maker',   amount: '₹1,299', method: 'Original Payment', status: 'Processed', date: '2024-03-22', eta: 'Credited' },
  { id: 'RF-2198', returnId: 'RT-8816', product: 'Tablet Air',     amount: '₹6,499', method: 'Bank Transfer',    status: 'Processing', date: '2024-03-20', eta: '2-3 days' },
  { id: 'RF-2194', returnId: 'RT-8814', product: 'Air Purifier',   amount: '₹2,189', method: 'Wallet Credit',    status: 'Pending',   date: '2024-03-18', eta: '4-5 days' },
];

const statusStyle = { Processed: 'badge-green', Processing: 'badge-cyan', Pending: 'badge-yellow' };

export default function RefundStatus() {
  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Refund & Replacement</h1>
          <p className="page-subtitle">Track the status of your refunds and replacements</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid-3 fade-in fade-in-delay-1" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Refunded',  value: '₹4,820', icon: 'account_balance_wallet', color: '#25f459' },
          { label: 'Processing',      value: '₹6,499', icon: 'sync',                  color: '#13daec' },
          { label: 'Pending',         value: '₹2,189', icon: 'pending',               color: '#facc15' },
        ].map((k, i) => (
          <div key={i} className="glass-card" style={{ borderRadius: 14, padding: 22, display: 'flex', alignItems: 'center', gap: 16 }}>
            <span className="material-icons-round" style={{ fontSize: 28, color: k.color, opacity: 0.8 }}>{k.icon}</span>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: 'white' }}>{k.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Refund cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="fade-in fade-in-delay-2">
        {REFUNDS.map(rf => (
          <div key={rf.id} className="glass-card" style={{ borderRadius: 14, padding: 22 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>{rf.product}</div>
                <div style={{ display: 'flex', gap: 10, fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
                  <span style={{ fontFamily: 'monospace', color: '#13daec' }}>{rf.id}</span>
                  <span>·</span>
                  <span>Return: <span style={{ fontFamily: 'monospace', color: 'rgba(19,218,236,0.6)' }}>{rf.returnId}</span></span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#25f459' }}>{rf.amount}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{rf.method}</div>
                </div>
                <span className={`badge ${statusStyle[rf.status]}`}>{rf.status}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {[
                { label: 'Initiated', value: rf.date },
                { label: 'ETA',       value: rf.eta },
                { label: 'Method',    value: rf.method },
              ].map(d => (
                <div key={d.label}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{d.label}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{d.value}</div>
                </div>
              ))}
            </div>

            {rf.status === 'Processing' && (
              <div style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Processing</span>
                  <span style={{ fontSize: 11, color: '#13daec' }}>60%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '60%', background: '#13daec' }} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}