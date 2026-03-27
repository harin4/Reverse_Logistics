import React, { useState } from 'react';
import PageLayout from "../../components/layout/PageLayout";
import { shipments } from '../../data/mockData';

const STATUS_COLOR = {
  'In Transit': 'badge-cyan',
  'Delivered':  'badge-green',
  'Delayed':    'badge-orange',
  'Pending':    'badge-yellow',
};

export default function ShipmentTracking() {
  const [search, setSearch] = useState('');
  const filtered = shipments.filter(s =>
    s.id.toLowerCase().includes(search.toLowerCase()) ||
    s.from.toLowerCase().includes(search.toLowerCase()) ||
    s.to.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 4 }}>Shipment Tracking</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>Monitor all active shipments across the network</p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input
          className="input"
          placeholder="Search by shipment ID, origin or destination…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 400 }}
        />
      </div>

      {/* Table */}
      <div className="glass-card" style={{ borderRadius: 14, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Shipment ID</th>
              <th>From</th>
              <th>To</th>
              <th>Items</th>
              <th>Carrier</th>
              <th>ETA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td style={{ color: '#13daec', fontWeight: 600, fontFamily: 'monospace' }}>{s.id}</td>
                <td style={{ color: 'rgba(255,255,255,0.8)' }}>{s.from}</td>
                <td style={{ color: 'rgba(255,255,255,0.8)' }}>{s.to}</td>
                <td>{s.items} items</td>
                <td>{s.carrier}</td>
                <td style={{ color: '#facc15' }}>{s.eta}</td>
                <td><span className={`badge ${STATUS_COLOR[s.status] || 'badge-gray'}`}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 32, textAlign: 'center', color: 'rgba(255,255,255,0.3)' }}>No shipments found</div>
        )}
      </div>
    </PageLayout>
  );
}
