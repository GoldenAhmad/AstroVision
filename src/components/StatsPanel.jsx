import { useEffect, useState } from 'react';
import { Satellite, Zap, AlertTriangle, Shield, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';

const CARDS = [
  { key: 'totalTracked', label: 'Tracked Objects', icon: Satellite, color: '#38bdf8', change: '+127', up: true },
  { key: 'activeSatellites', label: 'Active Satellites', icon: Shield, color: '#34d399', change: '+43', up: true },
  { key: 'debrisObjects', label: 'Debris Objects', icon: Zap, color: '#fb923c', change: '+84', up: true },
  { key: 'criticalAlerts', label: 'Critical Alerts', icon: AlertTriangle, color: '#f87171', change: '+1', up: true },
  { key: 'avgCollisionProb', label: 'Avg. Collision Prob.', icon: TrendingUp, color: '#a78bfa', change: '-0.02%', up: false, isPercent: true },
];

export default function StatsPanel({ stats }) {
  const [vals, setVals] = useState({});

  useEffect(() => {
    if (!stats) return;
    const targets = {};
    CARDS.forEach(c => { targets[c.key] = c.isPercent ? stats[c.key] * 100 : stats[c.key]; });
    const dur = 1800;
    const t0 = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = {};
      for (const k in targets) cur[k] = targets[k] * e;
      setVals(cur);
      if (p < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [stats]);

  if (!stats) return null;

  return (
    <div className="stats-grid">
      {CARDS.map((c, i) => {
        const Icon = c.icon;
        const raw = vals[c.key] ?? 0;
        const display = c.isPercent ? raw.toFixed(2) + '%' : Math.floor(raw).toLocaleString();
        return (
          <div key={c.key} className="glass-card stat-card anim-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="stat-card__glow" style={{ background: c.color }} />
            <div className="stat-card__header">
              <span className="stat-card__label">{c.label}</span>
              <div className="stat-card__icon" style={{ background: `${c.color}12` }}>
                <Icon size={17} color={c.color} />
              </div>
            </div>
            <div className="stat-card__value" style={{ color: c.color }}>{display}</div>
            <div className="stat-card__change" style={{ color: c.up ? 'var(--green)' : 'var(--red)' }}>
              {c.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
              <span className="mono" style={{ fontSize: 11 }}>{c.change}</span>
              <span style={{ color: 'var(--text-dim)', fontSize: 10 }}>vs last 24h</span>
            </div>
            <div className="progress-bar" style={{ marginTop: 8 }}>
              <div className="progress-bar__fill" style={{
                width: `${Math.min(100, (raw / (c.isPercent ? 1 : stats[c.key])) * 100)}%`,
                background: c.color,
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
