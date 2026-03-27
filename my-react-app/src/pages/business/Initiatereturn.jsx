import React, { useState } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useNavigate } from 'react-router-dom';

const STEPS = ['Select Item', 'Reason & Details', 'Schedule Pickup', 'Confirm'];

const PRODUCT_OPTIONS = [
  { id: 1, name: 'Laptop Pro 15"',      icon: 'laptop',       order: '#ORD-44201', date: '2024-02-15' },
  { id: 2, name: 'Wireless Headphones', icon: 'headphones',   order: '#ORD-44098', date: '2024-02-10' },
  { id: 3, name: 'Smart TV 55"',        icon: 'tv',           order: '#ORD-43887', date: '2024-01-28' },
  { id: 4, name: 'Coffee Maker',        icon: 'coffee',       order: '#ORD-43644', date: '2024-01-15' },
];

const REASONS = ['Defective / Not Working', 'Wrong Item Delivered', 'Changed My Mind', 'Not as Described', 'Damaged in Shipping'];

const TIME_SLOTS = ['10:00 AM – 12:00 PM', '12:00 PM – 2:00 PM', '2:00 PM – 4:00 PM', '4:00 PM – 6:00 PM'];

export default function InitiateReturn() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [reason, setReason] = useState('');
  const [desc, setDesc] = useState('');
  const [slot, setSlot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canNext = [
    () => selected !== null,
    () => reason !== '',
    () => slot !== '',
    () => true,
  ];

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else {
      setSubmitted(true);
      setTimeout(() => navigate('/customer'), 2000);
    }
  };

  if (submitted) return (
    <PageLayout accentColor="#13daec">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(37,244,89,0.15)', border: '2px solid #25f459', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, boxShadow: '0 0 24px rgba(37,244,89,0.3)' }}>
          <span className="material-icons-round" style={{ fontSize: 36, color: '#25f459' }}>check</span>
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'white', marginBottom: 8 }}>Return Initiated!</h2>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>Your return has been submitted. Redirecting to dashboard…</p>
      </div>
    </PageLayout>
  );

  return (
    <PageLayout accentColor="#13daec">
      <div className="page-header fade-in">
        <div>
          <h1 className="page-title">Initiate Return</h1>
          <p className="page-subtitle">Follow the steps to request a product return</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="glass-card fade-in fade-in-delay-1" style={{ borderRadius: 14, padding: '20px 28px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i < step ? '#13daec' : i === step ? 'rgba(19,218,236,0.2)' : 'rgba(255,255,255,0.06)',
                  border: i <= step ? '2px solid #13daec' : '2px solid rgba(255,255,255,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: i === step ? '0 0 14px rgba(19,218,236,0.45)' : 'none',
                  transition: 'all 0.3s',
                }}>
                  {i < step
                    ? <span className="material-icons-round" style={{ fontSize: 14, color: '#102022' }}>check</span>
                    : <span style={{ fontSize: 13, fontWeight: 700, color: i === step ? '#13daec' : 'rgba(255,255,255,0.3)' }}>{i + 1}</span>
                  }
                </div>
                <span style={{ fontSize: 11, marginTop: 6, color: i === step ? '#13daec' : i < step ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)', fontWeight: i === step ? 600 : 400 }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? '#13daec' : 'rgba(255,255,255,0.08)', margin: '0 8px', marginBottom: 22, transition: 'background 0.3s' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="glass-card fade-in fade-in-delay-2" style={{ borderRadius: 14, padding: 28, marginBottom: 20 }}>

        {/* Step 0: Select Item */}
        {step === 0 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'white', marginBottom: 18 }}>Select Product to Return</h3>
            <div className="grid-2">
              {PRODUCT_OPTIONS.map(p => (
                <div key={p.id} onClick={() => setSelected(p.id)} style={{
                  padding: 18, borderRadius: 12, cursor: 'pointer',
                  background: selected === p.id ? 'rgba(19,218,236,0.08)' : 'rgba(255,255,255,0.03)',
                  border: selected === p.id ? '1px solid rgba(19,218,236,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  transition: 'all 0.2s',
                  boxShadow: selected === p.id ? '0 0 16px rgba(19,218,236,0.12)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 11, background: selected === p.id ? 'rgba(19,218,236,0.15)' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span className="material-icons-round" style={{ fontSize: 22, color: selected === p.id ? '#13daec' : 'rgba(255,255,255,0.4)' }}>{p.icon}</span>
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{p.order} · {p.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Reason */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'white', marginBottom: 18 }}>Reason for Return</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {REASONS.map(r => (
                <div key={r} onClick={() => setReason(r)} style={{
                  padding: '14px 18px', borderRadius: 10, cursor: 'pointer',
                  background: reason === r ? 'rgba(19,218,236,0.08)' : 'rgba(255,255,255,0.03)',
                  border: reason === r ? '1px solid rgba(19,218,236,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  transition: 'all 0.2s',
                }}>
                  <span style={{ fontSize: 14, color: reason === r ? '#13daec' : 'rgba(255,255,255,0.7)' }}>{r}</span>
                  {reason === r && <span className="material-icons-round" style={{ fontSize: 18, color: '#13daec' }}>check_circle</span>}
                </div>
              ))}
            </div>
            <label style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Additional Description (optional)</label>
            <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3}
              placeholder="Describe the issue in detail…" className="glass-input" style={{ resize: 'vertical' }} />
          </div>
        )}

        {/* Step 2: Schedule Pickup */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'white', marginBottom: 4 }}>Schedule Pickup</h3>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>Choose a convenient time slot for tomorrow</p>
            <div className="grid-2">
              {TIME_SLOTS.map(t => (
                <div key={t} onClick={() => setSlot(t)} style={{
                  padding: '16px 18px', borderRadius: 10, cursor: 'pointer',
                  background: slot === t ? 'rgba(19,218,236,0.08)' : 'rgba(255,255,255,0.03)',
                  border: slot === t ? '1px solid rgba(19,218,236,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.2s',
                }}>
                  <span className="material-icons-round" style={{ color: slot === t ? '#13daec' : 'rgba(255,255,255,0.35)', fontSize: 20 }}>schedule</span>
                  <span style={{ fontSize: 14, color: slot === t ? '#13daec' : 'rgba(255,255,255,0.7)', fontWeight: slot === t ? 600 : 400 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'white', marginBottom: 20 }}>Confirm Return Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Product',   value: PRODUCT_OPTIONS.find(p => p.id === selected)?.name || '—' },
                { label: 'Reason',    value: reason || '—' },
                { label: 'Pickup Slot', value: slot || '—' },
                { label: 'Description', value: desc || 'No additional description.' },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', gap: 16, padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', minWidth: 110, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{row.label}</span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate('/customer')}
          style={{ padding: '10px 20px', borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' }}>
          {step === 0 ? 'Cancel' : '← Back'}
        </button>
        <button onClick={handleNext} disabled={!canNext[step]()} className="liquid-btn"
          style={{ padding: '10px 28px', borderRadius: 9, fontSize: 13, opacity: canNext[step]() ? 1 : 0.4, cursor: canNext[step]() ? 'pointer' : 'not-allowed' }}>
          {step === STEPS.length - 1 ? 'Submit Return ✓' : 'Next →'}
        </button>
      </div>
    </PageLayout>
  );
}
