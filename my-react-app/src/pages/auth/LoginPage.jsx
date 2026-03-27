import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, ROLES } from '../../context/AppContext';

const ROLE_ROUTES = {
  admin:     '/admin',
  business:  '/business',
  customer:  '/customer',
  partner:   '/partner',
  logistics: '/logistics',
};

const ROLE_OPTIONS = [
  { value: 'admin',     label: 'Platform Administrator' },
  { value: 'business',  label: 'Business User'          },
  { value: 'customer',  label: 'Customer'               },
  { value: 'partner',   label: 'Service Partner'        },
  { value: 'logistics', label: 'Logistics Manager'      },
];

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [role, setRole]       = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [err, setErr]           = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role)     { setErr('Please select a role.'); return; }
    if (!email)    { setErr('Email is required.'); return; }
    if (!password) { setErr('Password is required.'); return; }
    setErr('');
    setLoading(true);
    setTimeout(() => {
      login(role);
      navigate(ROLE_ROUTES[role]);
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#102022', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Inter, sans-serif', position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.55,
          width: '50vw', height: '50vw', top: '-10%', left: '-10%',
          background: 'radial-gradient(circle, rgba(19,218,236,0.35) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5,
          width: '40vw', height: '40vw', bottom: '-10%', right: '-10%',
          background: 'radial-gradient(circle, rgba(15,76,58,0.5) 0%, transparent 70%)',
        }} />
      </div>

      {/* Card */}
      <div style={{
        position: 'relative', zIndex: 10, width: '100%', maxWidth: 420, margin: '0 16px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
        backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 48px rgba(0,0,0,0.4)',
        borderRadius: 20, padding: '40px 36px',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, margin: '0 auto 16px',
            background: 'linear-gradient(135deg, rgba(19,218,236,0.2), rgba(19,218,236,0.05))',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(19,218,236,0.15)',
          }}>
            <span className="material-icons-round" style={{ color: '#13daec', fontSize: 30 }}>recycling</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 6 }}>EcoLoop Platform</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Reverse Logistics OS — Secure Access</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Role */}
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Access Level
            </label>
            <div style={{ position: 'relative' }}>
              <span className="material-icons-round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', fontSize: 18, pointerEvents: 'none' }}>admin_panel_settings</span>
              <select
                value={role} onChange={e => setRole(e.target.value)}
                className="glass-input" style={{ paddingLeft: 40 }}
              >
                <option value="">Choose your role…</option>
                {ROLE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Email
            </label>
            <div style={{ position: 'relative' }}>
              <span className="material-icons-round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', fontSize: 18, pointerEvents: 'none' }}>mail_outline</span>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com" className="glass-input" style={{ paddingLeft: 40 }} />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.55)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <span className="material-icons-round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', fontSize: 18, pointerEvents: 'none' }}>lock_outline</span>
              <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" className="glass-input" style={{ paddingLeft: 40, paddingRight: 40 }} />
              <button type="button" onClick={() => setShowPass(p => !p)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}>
                <span className="material-icons-round" style={{ color: 'rgba(255,255,255,0.35)', fontSize: 18 }}>{showPass ? 'visibility' : 'visibility_off'}</span>
              </button>
            </div>
          </div>

          {err && <div style={{ fontSize: 12, color: '#f87171', background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: 8, padding: '8px 12px' }}>{err}</div>}

          <button type="submit" className="liquid-btn" style={{ borderRadius: 10, padding: '13px', fontSize: 14, marginTop: 4 }} disabled={loading}>
            {loading ? 'Authenticating…' : 'Log in to Dashboard'}
          </button>
        </form>

        {/* Demo hint */}
        <div style={{ marginTop: 24, padding: '14px', borderRadius: 10, background: 'rgba(19,218,236,0.05)', border: '1px solid rgba(19,218,236,0.1)' }}>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: 8 }}>DEMO — Select any role, enter any email/password</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
            {ROLE_OPTIONS.map(o => (
              <button key={o.value} onClick={() => { setRole(o.value); setEmail(`demo@ecoloop.io`); setPassword('demo1234'); }}
                style={{
                  fontSize: 11, padding: '3px 10px', borderRadius: 99, cursor: 'pointer', fontFamily: 'inherit',
                  background: role === o.value ? 'rgba(19,218,236,0.15)' : 'rgba(255,255,255,0.05)',
                  border: role === o.value ? '1px solid rgba(19,218,236,0.3)' : '1px solid rgba(255,255,255,0.08)',
                  color: role === o.value ? '#13daec' : 'rgba(255,255,255,0.5)',
                }}>
                {o.value}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 20, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: 0.3 }}>
          <span className="material-icons-round" style={{ fontSize: 12 }}>verified_user</span>
          <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}>256-bit SSL Secured</span>
        </div>
      </div>
    </div>
  );
}