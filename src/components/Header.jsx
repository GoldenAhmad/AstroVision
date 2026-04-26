import { useState, useEffect } from 'react';
import { Orbit, Bell, Settings, Search, Radio, Wifi, Moon, ChevronDown } from 'lucide-react';

export default function Header({ alertCount = 3 }) {
  const [time, setTime] = useState(new Date());
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const utc = time.toUTCString().slice(17, 25);
  const missionDay = Math.floor((time - new Date('2026-01-01')) / 86400000);

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="header-logo">
          <Orbit size={24} color="#050a18" strokeWidth={2.5} />
        </div>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="text-gradient">AstroVision</span>
            <span style={{
              fontSize: 9, padding: '2px 7px', borderRadius: 6,
              background: 'rgba(167,139,250,0.15)', color: '#a78bfa',
              fontWeight: 600, letterSpacing: 0.5,
            }}>
              v2.0
            </span>
          </h1>
          <p style={{ fontSize: 10, color: 'var(--text-dim)', letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Space Debris Intelligence Platform
          </p>
        </div>
      </div>

      <div className="header-center">
        <div className="status-dot status-dot--live">
          <span className="status-dot__circle" />
          <Wifi size={11} />
          <span>Space-Track API</span>
        </div>
        <div className="status-dot status-dot--live">
          <span className="status-dot__circle" />
          <Radio size={11} />
          <span>TLE Feed</span>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '6px 14px', borderRadius: 'var(--radius-sm)',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid var(--border-subtle)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase' }}>UTC</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--cyan)' }}>{utc}</div>
          </div>
          <div style={{ width: 1, height: 24, background: 'var(--border-subtle)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Mission Day</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--purple)' }}>D+{missionDay}</div>
          </div>
        </div>
      </div>

      <div className="header-actions">
        {searchOpen && (
          <input
            className="input"
            style={{ width: 200, height: 36, fontSize: 12 }}
            placeholder="Search objects..."
            autoFocus
            onBlur={() => setSearchOpen(false)}
          />
        )}
        <button className="header-btn" onClick={() => setSearchOpen(!searchOpen)}>
          <Search size={16} />
        </button>
        <button className="header-btn">
          <Bell size={16} />
          {alertCount > 0 && <span className="header-btn__badge">{alertCount}</span>}
        </button>
        <button className="header-btn">
          <Settings size={16} />
        </button>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'var(--gradient-cosmic)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff', cursor: 'pointer',
          boxShadow: '0 2px 10px rgba(99,102,241,0.3)',
        }}>
          AV
        </div>
      </div>
    </header>
  );
}
