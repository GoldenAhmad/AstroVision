import { useState } from 'react';
import { AlertTriangle, Clock, ChevronRight, Shield, Rocket, Navigation, Eye } from 'lucide-react';

const LEVEL_MAP = {
  critical: { cls: 'badge-critical', icon: '🔴', accent: 'var(--red)' },
  high: { cls: 'badge-high', icon: '🟠', accent: 'var(--orange)' },
  medium: { cls: 'badge-medium', icon: '🟡', accent: 'var(--amber)' },
  low: { cls: 'badge-low', icon: '🟢', accent: 'var(--green)' },
};

export default function AlertsPanel({ alerts, onViewDetail, onManeuver }) {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = alerts.filter(a => filter === 'all' || a.level === filter);
  const critCount = alerts.filter(a => a.level === 'critical').length;

  return (
    <div className="glass-card alerts-panel" style={{ padding: 20, height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 'var(--radius-md)',
            background: 'rgba(248,113,113,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <AlertTriangle size={19} color="var(--red)" />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 600 }}>Collision Alerts</h3>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Real-time proximity warnings</p>
          </div>
        </div>
        {critCount > 0 && (
          <span className="badge badge-critical" style={{ animation: 'badge-pulse 1.5s infinite' }}>
            {critCount} CRITICAL
          </span>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 5, marginBottom: 14 }}>
        {['all', 'critical', 'high', 'medium'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn btn-sm ${filter === f ? '' : 'btn-ghost'}`}
            style={filter === f ? {
              background: 'rgba(56,189,248,0.15)', color: 'var(--cyan)',
              border: '1px solid rgba(56,189,248,0.3)',
            } : {}}
          >
            {f === 'all' ? `All (${alerts.length})` : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="alerts-panel__list">
        {filtered.map((alert) => {
          const cfg = LEVEL_MAP[alert.level];
          const isOpen = expanded === alert.id;
          return (
            <div
              key={alert.id}
              className={`alert-item alert-item--${alert.level}`}
              onClick={() => setExpanded(isOpen ? null : alert.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{cfg.icon}</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="truncate" style={{ fontSize: 13, fontWeight: 500 }}>
                      {alert.object1} ↔ {alert.object2}
                    </div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', display: 'flex', gap: 10, marginTop: 2 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Clock size={9} /> TCA: {alert.timeToClosest}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Navigation size={9} /> {alert.distance} km
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: cfg.accent }}>
                    {alert.probability}%
                  </span>
                  <ChevronRight size={14} color="var(--text-dim)"
                    style={{ transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}
                  />
                </div>
              </div>

              {isOpen && (
                <div style={{
                  marginTop: 12, paddingTop: 12,
                  borderTop: '1px solid var(--border-subtle)',
                  animation: 'fadeInUp 0.2s ease-out',
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
                    <MiniStat label="Miss Distance" value={`${alert.distance} km`} />
                    <MiniStat label="Probability" value={`${alert.probability}%`} />
                    <MiniStat label="Time to TCA" value={alert.timeToClosest} />
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={(e) => { e.stopPropagation(); onViewDetail?.(alert); }}>
                      <Eye size={13} /> View Details
                    </button>
                    <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={(e) => { e.stopPropagation(); onManeuver?.(alert); }}>
                      <Rocket size={13} /> Plan Maneuver
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={{ textAlign: 'center', padding: 8, background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-xs)' }}>
      <div style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>{label}</div>
      <div className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{value}</div>
    </div>
  );
}
