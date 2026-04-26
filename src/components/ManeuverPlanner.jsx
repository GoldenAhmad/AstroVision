import { useState } from 'react';
import { Rocket, CheckCircle, AlertTriangle, Clock, Fuel, ArrowRight, Shield, X, Zap } from 'lucide-react';

const MANEUVER_OPTIONS = [
  {
    id: 'prograde',
    name: 'Prograde Burn',
    description: 'Raise orbit altitude to increase separation distance',
    deltaV: '0.34 m/s',
    fuel: '2.1 kg',
    duration: '12 sec',
    newDistance: '28.4 km',
    risk: 'low',
    success: 99.2,
  },
  {
    id: 'retrograde',
    name: 'Retrograde Burn',
    description: 'Lower orbit altitude for faster passage below debris',
    deltaV: '0.28 m/s',
    fuel: '1.8 kg',
    duration: '9 sec',
    newDistance: '19.7 km',
    risk: 'low',
    success: 97.8,
  },
  {
    id: 'radial',
    name: 'Radial Maneuver',
    description: 'Cross-track adjustment for lateral avoidance',
    deltaV: '0.51 m/s',
    fuel: '3.4 kg',
    duration: '18 sec',
    newDistance: '42.1 km',
    risk: 'low',
    success: 99.7,
  },
];

export default function ManeuverPlanner({ satellite, alert, onClose, onConfirm }) {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState('select'); // select | review | confirmed

  const handleConfirm = () => {
    setStep('confirmed');
    setTimeout(() => onConfirm?.(selected), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 700 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: 'var(--gradient-brand)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Rocket size={22} color="#050a18" />
            </div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>Avoidance Maneuver Planner</h2>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                {satellite?.name || 'ISS (ZARYA)'} — Collision avoidance planning
              </p>
            </div>
          </div>
          <button className="header-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Current Threat Info */}
        <div style={{
          padding: 14, borderRadius: 'var(--radius-md)',
          background: 'rgba(248,113,113,0.06)',
          border: '1px solid rgba(248,113,113,0.2)',
          display: 'flex', alignItems: 'center', gap: 12,
          marginBottom: 20,
        }}>
          <AlertTriangle size={20} color="var(--red)" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--red)' }}>Active Collision Threat</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              Miss distance: <strong className="mono" style={{ color: 'var(--text-primary)' }}>
                {alert?.distance || '1.34'} km
              </strong> — Probability: <strong className="mono" style={{ color: 'var(--red)' }}>
                {alert?.probability || '87.30'}%
              </strong> — TCA: <strong className="mono" style={{ color: 'var(--amber)' }}>
                {alert?.timeToClosest || '2h 14m'}
              </strong>
            </div>
          </div>
        </div>

        {step === 'confirmed' ? (
          <div style={{
            textAlign: 'center', padding: '40px 0',
            animation: 'fadeInUp 0.4s ease-out',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(52,211,153,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <CheckCircle size={36} color="var(--green)" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--green)', marginBottom: 8 }}>
              Maneuver Confirmed
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 360, margin: '0 auto' }}>
              {MANEUVER_OPTIONS.find(m => m.id === selected)?.name} has been queued for execution.
              Estimated new miss distance: <strong style={{ color: 'var(--green)' }}>
                {MANEUVER_OPTIONS.find(m => m.id === selected)?.newDistance}
              </strong>
            </p>
          </div>
        ) : (
          <>
            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <StepBadge num={1} active={step === 'select'} done={step === 'review'} label="Select Maneuver" />
              <ArrowRight size={14} color="var(--text-dim)" />
              <StepBadge num={2} active={step === 'review'} done={false} label="Review & Confirm" />
            </div>

            {step === 'select' && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {MANEUVER_OPTIONS.map(opt => (
                    <div
                      key={opt.id}
                      className={`maneuver-option ${selected === opt.id ? 'maneuver-option--selected' : ''}`}
                      onClick={() => setSelected(opt.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <Zap size={16} color="var(--cyan)" />
                          <span style={{ fontSize: 15, fontWeight: 600 }}>{opt.name}</span>
                        </div>
                        <span className="badge badge-low">{opt.success}% success</span>
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>{opt.description}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                        <MiniMetric icon={<Rocket size={11} />} label="ΔV" value={opt.deltaV} />
                        <MiniMetric icon={<Fuel size={11} />} label="Fuel" value={opt.fuel} />
                        <MiniMetric icon={<Clock size={11} />} label="Burn" value={opt.duration} />
                        <MiniMetric icon={<Shield size={11} />} label="New Dist." value={opt.newDistance} />
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className="btn btn-primary btn-block btn-lg"
                  style={{ marginTop: 20 }}
                  disabled={!selected}
                  onClick={() => setStep('review')}
                >
                  Continue to Review <ArrowRight size={16} />
                </button>
              </>
            )}

            {step === 'review' && selected && (
              <div style={{ animation: 'fadeInUp 0.3s ease-out' }}>
                <div className="glass-card" style={{ marginBottom: 20 }}>
                  <h4 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                    {MANEUVER_OPTIONS.find(m => m.id === selected)?.name}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {Object.entries({
                      'Delta-V': MANEUVER_OPTIONS.find(m => m.id === selected)?.deltaV,
                      'Fuel Cost': MANEUVER_OPTIONS.find(m => m.id === selected)?.fuel,
                      'Burn Duration': MANEUVER_OPTIONS.find(m => m.id === selected)?.duration,
                      'New Miss Distance': MANEUVER_OPTIONS.find(m => m.id === selected)?.newDistance,
                      'Success Rate': MANEUVER_OPTIONS.find(m => m.id === selected)?.success + '%',
                      'Residual Risk': 'Negligible',
                    }).map(([k, v]) => (
                      <div key={k} className="telemetry-row" style={{ padding: '6px 0' }}>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{k}</span>
                        <span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{
                  padding: 12, borderRadius: 'var(--radius-sm)',
                  background: 'rgba(251,191,36,0.06)',
                  border: '1px solid rgba(251,191,36,0.2)',
                  fontSize: 12, color: 'var(--amber)',
                  display: 'flex', alignItems: 'center', gap: 8,
                  marginBottom: 16,
                }}>
                  <AlertTriangle size={14} />
                  This action will consume propellant and alter the satellite's orbit. Confirm to proceed.
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setStep('select')}>
                    ← Back
                  </button>
                  <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleConfirm}>
                    <CheckCircle size={16} /> Confirm & Execute Maneuver
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function StepBadge({ num, active, done, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{
        width: 24, height: 24, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, fontWeight: 700,
        background: done ? 'var(--green)' : active ? 'var(--cyan)' : 'rgba(255,255,255,0.08)',
        color: done || active ? '#050a18' : 'var(--text-muted)',
      }}>
        {done ? <CheckCircle size={14} /> : num}
      </span>
      <span style={{ fontSize: 12, color: active ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: active ? 600 : 400 }}>
        {label}
      </span>
    </div>
  );
}

function MiniMetric({ icon, label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, color: 'var(--text-dim)', fontSize: 10, marginBottom: 3 }}>
        {icon} {label}
      </div>
      <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--cyan)' }}>{value}</div>
    </div>
  );
}
