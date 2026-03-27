import React from 'react';
import PageLayout from '../../components/layout/PageLayout';

const TRACK_EVENTS = [
  { time: 'Today, 2:14 PM', event: 'Out for Pickup',          detail: 'Agent Ravi Kumar is on the way',      done: true,  active: true  },
  { time: 'Today, 10:30 AM', event: 'Pickup Confirmed',       detail: 'Slot 10AM–12PM confirmed',            done: true,  active: false },
  { time: 'Yesterday, 4:22 PM', event: 'Return Requested',    detail: 'Return RT-8821 initiated',            done: true,  active: false },
];

export default function PickupTracking() {
  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Track Pickup</h1>
          <p className="page-subtitle">Real-time status for your scheduled pickup</p>
        </div>
      </div>

      <div className="grid-2 fade-in fade-in-delay-1" style={{ marginBottom: 24 }}>
        {/* Map placeholder */}
        <div className="glass-card" style={{ borderRadius: 14, padding: 0, overflow: 'hidden', minHeight: 280 }}>
          <div style={{ background: 'rgba(19,218,236,0.05)', height: '100%', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, border: '1px solid rgba(19,218,236,0.1)', borderRadius: 14, position: 'relative' }}>
            {/* Grid lines for map effect */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(19,218,236,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(19,218,236,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px', borderRadius: 14 }} />
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
              <span className="material-icons-round" style={{ fontSize: 48, color: 'rgba(19,218,236,0.3)', display: 'block', marginBottom: 8 }}>map</span>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Live map tracking</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 4 }}>Agent is 2.3 km away</div>
            </div>
            {/* Animated ping */}
            <div style={{ position: 'absolute', top: '45%', left: '55%', width: 14, height: 14 }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#13daec', opacity: 0.8, animation: 'ping 1.5s infinite' }} />
              <div style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: '#13daec' }} />
            </div>
            <style>{`@keyframes ping { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.5);opacity:0} }`}</style>
          </div>
        </div>

        {/* Pickup detail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="glass-card" style={{ borderRadius: 14, padding: 20 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(19,218,236,0.1)', border: '2px solid rgba(19,218,236,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-icons-round" style={{ color: '#13daec', fontSize: 22 }}>person</span>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>Ravi Kumar</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Pickup Agent · FastLogix</div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <div className="pulse-dot" />
              </div>
            </div>
            {[
              { icon: 'inventory_2',  label: 'Item',      value: 'Laptop Pro 15"' },
              { icon: 'tag',          label: 'Return ID', value: 'RT-8821' },
              { icon: 'schedule',     label: 'Slot',      value: 'Today 2:00 PM – 4:00 PM' },
              { icon: 'location_on',  label: 'Address',   value: '12 MG Road, Chennai 600001' },
            ].map(d => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="material-icons-round" style={{ fontSize: 16, color: 'rgba(255,255,255,0.35)' }}>{d.icon}</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', minWidth: 72 }}>{d.label}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{d.value}</span>
              </div>
            ))}
          </div>

          <div className="glass-card" style={{ borderRadius: 14, padding: 18 }}>
            <span className="badge badge-cyan" style={{ marginBottom: 8, display: 'inline-flex' }}>Out for Pickup</span>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#13daec', marginBottom: 4 }}>~25 min away</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>ETA: 2:40 PM today</div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 20 }}>Tracking Timeline</h3>
        {TRACK_EVENTS.map((e, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, marginBottom: i < TRACK_EVENTS.length - 1 ? 0 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                background: e.active ? 'rgba(19,218,236,0.15)' : 'rgba(255,255,255,0.05)',
                border: `2px solid ${e.done ? (e.active ? '#13daec' : 'rgba(19,218,236,0.4)') : 'rgba(255,255,255,0.1)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: e.active ? '0 0 14px rgba(19,218,236,0.35)' : 'none',
              }}>
                <span className="material-icons-round" style={{ fontSize: 16, color: e.done ? '#13daec' : 'rgba(255,255,255,0.25)' }}>
                  {e.active ? 'local_shipping' : 'check'}
                </span>
              </div>
              {i < TRACK_EVENTS.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 30, background: 'rgba(19,218,236,0.2)', margin: '4px 0' }} />}
            </div>
            <div style={{ paddingBottom: i < TRACK_EVENTS.length - 1 ? 20 : 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: e.active ? '#13daec' : 'rgba(255,255,255,0.8)', marginBottom: 2 }}>{e.event}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 2 }}>{e.detail}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}