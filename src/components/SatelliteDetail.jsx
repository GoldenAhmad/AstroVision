import { X, MapPin, Gauge, ArrowUpRight, Clock, Shield, AlertTriangle, Rocket, ExternalLink, Copy } from 'lucide-react';

export default function SatelliteDetail({ satellite, onClose, onManeuver }) {
  if (!satellite) return null;

  const isDebris = satellite.name?.includes('DEB') || satellite.isDebris;

  const fields = [
    { label: 'Object Name', value: satellite.name, mono: false },
    { label: 'Latitude', value: `${satellite.lat?.toFixed(4)}°`, mono: true },
    { label: 'Longitude', value: `${satellite.lng?.toFixed(4)}°`, mono: true },
    { label: 'Altitude', value: `${satellite.alt?.toFixed(1)} km`, mono: true },
    { label: 'Velocity', value: `${satellite.velocity?.toFixed(3)} km/s`, mono: true },
    { label: 'Object Type', value: isDebris ? 'Debris' : 'Active Satellite', mono: false },
    { label: 'Orbit Type', value: satellite.alt > 35000 ? 'GEO' : satellite.alt > 2000 ? 'MEO' : 'LEO', mono: false },
    { label: 'Epoch', value: new Date().toISOString().slice(0, 19) + 'Z', mono: true },
  ];

  return (
    <div className="detail-panel">
      <div className="detail-panel__header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              width: 10, height: 10, borderRadius: '50%',
              background: isDebris ? 'var(--red)' : 'var(--green)',
              boxShadow: `0 0 8px ${isDebris ? 'var(--red)' : 'var(--green)'}`,
            }} />
            <h3 style={{ fontSize: 18, fontWeight: 700 }}>{satellite.name}</h3>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            Object Detail & Telemetry
          </p>
        </div>
        <button className="header-btn" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="detail-panel__body">
        {/* Status Banner */}
        <div style={{
          padding: 14, borderRadius: 'var(--radius-md)',
          background: isDebris ? 'rgba(248,113,113,0.06)' : 'rgba(52,211,153,0.06)',
          border: `1px solid ${isDebris ? 'rgba(248,113,113,0.2)' : 'rgba(52,211,153,0.2)'}`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          {isDebris ? <AlertTriangle size={18} color="var(--red)" /> : <Shield size={18} color="var(--green)" />}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: isDebris ? 'var(--red)' : 'var(--green)' }}>
              {isDebris ? 'Tracked Debris — Monitor for Conjunctions' : 'Active & Operational'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {isDebris ? 'This object is uncontrolled and may pose collision risk.' : 'This satellite is under active station-keeping control.'}
            </div>
          </div>
        </div>

        {/* Orbital Parameters */}
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Orbital Parameters
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {fields.map(f => (
              <div key={f.label} className="telemetry-row">
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.label}</span>
                <span className={f.mono ? 'mono' : ''} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <MetricBox label="Perigee" value={`${(satellite.alt * 0.95)?.toFixed(0)} km`} color="var(--cyan)" />
          <MetricBox label="Apogee" value={`${(satellite.alt * 1.05)?.toFixed(0)} km`} color="var(--purple)" />
          <MetricBox label="Inclination" value={`${(Math.random() * 90 + 10).toFixed(1)}°`} color="var(--amber)" />
        </div>

        {/* Conjunction History */}
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Recent Conjunctions
          </h4>
          {[
            { obj: 'COSMOS 2251 DEB', dist: '4.2 km', time: '2h ago', risk: 'high' },
            { obj: 'SL-16 R/B', dist: '18.7 km', time: '6h ago', risk: 'medium' },
            { obj: 'CZ-2C DEB', dist: '89.3 km', time: '14h ago', risk: 'low' },
          ].map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '8px 10px', borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.02)',
              marginBottom: 6,
            }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{c.obj}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--text-dim)' }}>{c.time}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{c.dist}</div>
                <span className={`badge badge-${c.risk}`} style={{ fontSize: 9 }}>{c.risk.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          {!isDebris && (
            <button className="btn btn-primary btn-block" onClick={() => onManeuver?.(satellite)}>
              <Rocket size={15} /> Plan Avoidance Maneuver
            </button>
          )}
          <button className="btn btn-ghost btn-block">
            <ExternalLink size={14} /> View on Space-Track
          </button>
          <button className="btn btn-ghost btn-block">
            <Copy size={14} /> Copy TLE Data
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricBox({ label, value, color }) {
  return (
    <div style={{
      padding: 12, borderRadius: 'var(--radius-sm)',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--border-subtle)',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
      <div className="mono" style={{ fontSize: 15, fontWeight: 700, color }}>{value}</div>
    </div>
  );
}
