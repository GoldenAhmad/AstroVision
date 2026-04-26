import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { TrendingUp, PieChart as PieIcon, BarChart3 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(10, 14, 26, 0.95)',
      border: '1px solid rgba(56,189,248,0.3)',
      borderRadius: 8, padding: '8px 12px',
      fontFamily: 'var(--font-mono)', fontSize: 12,
    }}>
      <div style={{ color: '#94a3b8', marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontWeight: 600 }}>
          {p.value?.toLocaleString()}
        </div>
      ))}
    </div>
  );
};

export function DebrisTrendChart({ data }) {
  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <TrendingUp size={16} color="#38bdf8" />
        <h3 style={{ fontSize: 14, fontWeight: 600 }}>Debris Growth Trend</h3>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="debrisGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="count" stroke="#38bdf8" strokeWidth={2}
            fill="url(#debrisGradient)" dot={{ fill: '#38bdf8', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#38bdf8', stroke: '#0a0e1a', strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RiskDistributionChart({ data }) {
  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.5s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <PieIcon size={16} color="#a78bfa" />
        <h3 style={{ fontSize: 14, fontWeight: 600 }}>Risk Distribution</h3>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <ResponsiveContainer width="50%" height={180}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
              paddingAngle={4} dataKey="value" strokeWidth={0}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
              <span style={{
                width: 10, height: 10, borderRadius: 3,
                background: d.color, display: 'inline-block',
              }} />
              <span style={{ color: 'var(--text-secondary)', minWidth: 60 }}>{d.name}</span>
              <span className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OrbitDistributionChart({ data }) {
  const chartData = Object.entries(data).map(([name, value]) => ({ name, value }));
  const colors = ['#38bdf8', '#a78bfa', '#fbbf24'];

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.6s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <BarChart3 size={16} color="#34d399" />
        <h3 style={{ fontSize: 14, fontWeight: 600 }}>Debris by Orbit Type</h3>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={chartData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {chartData.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
