import React from 'react';
import Sidebar from '../common/Sidebar';

export default function PageLayout({ children, accentColor = '#13daec' }) {
  return (
    <div className="sidebar-layout" style={{ background: '#102022', minHeight: '100vh' }}>
      {/* Ambient blobs */}
      <div className="ambient-bg" style={{ zIndex: 0 }}>
        <div className="ambient-blob" style={{
          width: '50vw', height: '50vw',
          top: '-10%', left: '-10%',
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)`,
        }} />
        <div className="ambient-blob" style={{
          width: '40vw', height: '40vw',
          bottom: '-15%', right: '-10%',
          background: 'radial-gradient(circle, rgba(14,30,80,0.4) 0%, transparent 70%)',
        }} />
      </div>

      <Sidebar />

      <div className="main-content" style={{ position: 'relative', zIndex: 1, padding: '32px 32px 48px' }}>
        {children}
      </div>
    </div>
  );
}