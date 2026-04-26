import { useState, useEffect } from 'react';
import { Activity, Thermometer, Battery, Signal, Cpu, HardDrive, Wifi, Zap } from 'lucide-react';

function genVal(base, range) {
  return (base + (Math.random() - 0.5) * range).toFixed(1);
}

const CHANNELS = [
  { id: 'cpu', label: 'AI Processor Load', icon: Cpu, unit: '%', base: 72, range: 20, color: 'var(--cyan)', warn: 90 },
  { id: 'mem', label: 'Memory Usage', icon: HardDrive, unit: '%', base: 58, range: 15, color: 'var(--purple)', warn: 85 },
  { id: 'temp', label: 'GPU Temperature', icon: Thermometer, unit: '°C', base: 64, range: 10, color: 'var(--orange)', warn: 80 },
  { id: 'bw', label: 'Data Bandwidth', icon: Wifi, unit: 'Mbps', base: 245, range: 80, color: 'var(--green)', warn: 400 },
  { id: 'power', label: 'Power Draw', icon: Zap, unit: 'W', base: 380, range: 50, color: 'var(--amber)', warn: 450 },
  { id: 'signal', label: 'Signal Strength', icon: Signal, unit: 'dBm', base: -42, range: 10, color: 'var(--teal)', warn: -60 },
  { id: 'latency', label: 'Processing Latency', icon: Activity, unit: 'ms', base: 14, range: 8, color: 'var(--pink)', warn: 30 },
  { id: 'battery', label: 'UPS Battery', icon: Battery, unit: '%', base: 94, range: 6, color: 'var(--green)', warn: 20 },
];

export default function LiveTelemetry() {
  const [values, setValues] = useState({});

  useEffect(() => {
    const update = () => {
      const v = {};
      CHANNELS.forEach(ch => {
        v[ch.id] = parseFloat(genVal(ch.base, ch.range));
      });
      setValues(v);
    };
    update();
    const t = setInterval(update, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="glass-card anim-fade-up" style={{ animationDelay: '0.2s' }}>
      <div className="section-title">
        <div className="section-title__icon" style={{ background: 'rgba(56,189,248,0.1)' }}>
          <Activity size={19} color="var(--cyan)" />
        </div>
        <div>
          <h3>Live System Telemetry</h3>
          <p>Real-time platform health monitoring</p>
        </div>
        <span className="badge badge-live" style={{ marginLeft: 'auto' }}>● LIVE</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {CHANNELS.map(ch => {
          const Icon = ch.icon;
          const val = values[ch.id] ?? ch.base;
          const pct = ch.unit === '%' ? val : Math.min(100, Math.abs(val / ch.warn) * 100);
          const isWarn = ch.unit === '%' ? val > ch.warn : Math.abs(val) > Math.abs(ch.warn);

          return (
            <div key={ch.id} style={{
              padding: 12, borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${isWarn ? 'rgba(248,113,113,0.3)' : 'var(--border-subtle)'}`,
              transition: 'all 0.3s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Icon size={13} color={ch.color} />
                <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>{ch.label}</span>
              </div>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: isWarn ? 'var(--red)' : ch.color, marginBottom: 6 }}>
                {val}<span style={{ fontSize: 11, color: 'var(--text-dim)', marginLeft: 2 }}>{ch.unit}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar__fill" style={{
                  width: `${Math.min(100, pct)}%`,
                  background: isWarn ? 'var(--red)' : ch.color,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
