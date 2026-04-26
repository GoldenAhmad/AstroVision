import { useState, useMemo } from 'react';
import { Search, Filter, Download, ExternalLink } from 'lucide-react';

const RISK_COLORS = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
};

export default function DebrisCatalog({ debris }) {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sortBy, setSortBy] = useState('riskLevel');

  const filtered = useMemo(() => {
    let items = [...debris];
    if (search) {
      items = items.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.id.toLowerCase().includes(search.toLowerCase()) ||
        d.origin.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (riskFilter !== 'all') {
      items = items.filter(d => d.riskLevel === riskFilter);
    }
    const riskOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    items.sort((a, b) => {
      if (sortBy === 'riskLevel') return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
      if (sortBy === 'altitude') return b.altitude - a.altitude;
      if (sortBy === 'size') return parseFloat(b.size) - parseFloat(a.size);
      return 0;
    });
    return items;
  }, [debris, search, riskFilter, sortBy]);

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.5s' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600 }}>
          Debris Catalog <span style={{ color: 'var(--text-muted)', fontSize: 13, fontWeight: 400 }}>
            ({filtered.length} objects)
          </span>
        </h3>
        <button className="btn-glow" style={{ padding: '6px 14px', fontSize: 12 }}>
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{
          flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)',
          padding: '8px 12px', border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <Search size={14} color="var(--text-muted)" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by ID, name, or origin..."
            style={{
              background: 'none', border: 'none', color: 'var(--text-primary)',
              fontFamily: 'var(--font-main)', fontSize: 13, width: '100%', outline: 'none',
            }}
          />
        </div>
        <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)} style={{
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          color: 'var(--text-primary)', borderRadius: 'var(--radius-sm)',
          padding: '8px 12px', fontFamily: 'var(--font-main)', fontSize: 13, cursor: 'pointer',
        }}>
          <option value="all">All Risks</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          color: 'var(--text-primary)', borderRadius: 'var(--radius-sm)',
          padding: '8px 12px', fontFamily: 'var(--font-main)', fontSize: 13, cursor: 'pointer',
        }}>
          <option value="riskLevel">Sort: Risk Level</option>
          <option value="altitude">Sort: Altitude</option>
          <option value="size">Sort: Size</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ overflow: 'auto', maxHeight: 400 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['ID', 'Origin', 'Size (cm)', 'Altitude (km)', 'Velocity (km/s)', 'Risk', 'Status'].map(h => (
                <th key={h} style={{
                  textAlign: 'left', padding: '10px 12px',
                  color: 'var(--text-muted)', fontSize: 11,
                  fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 30).map((d) => (
              <tr key={d.id} style={{
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                transition: 'background 0.15s',
                cursor: 'pointer',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(56,189,248,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td className="mono" style={{ padding: '10px 12px', color: '#38bdf8', fontWeight: 500 }}>
                  {d.id}
                </td>
                <td style={{ padding: '10px 12px' }}>{d.origin}</td>
                <td className="mono" style={{ padding: '10px 12px' }}>{d.size}</td>
                <td className="mono" style={{ padding: '10px 12px' }}>{d.altitude}</td>
                <td className="mono" style={{ padding: '10px 12px' }}>{d.velocity}</td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    padding: '2px 8px', borderRadius: 10, fontSize: 11, fontWeight: 500,
                    background: `${RISK_COLORS[d.riskLevel]}18`,
                    color: RISK_COLORS[d.riskLevel],
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: RISK_COLORS[d.riskLevel], display: 'inline-block',
                    }} />
                    {d.riskLevel.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{
                    fontSize: 11,
                    color: d.trackable ? '#34d399' : '#f87171',
                  }}>
                    {d.trackable ? 'Tracked' : 'Untracked'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
