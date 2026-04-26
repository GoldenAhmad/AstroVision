import { useState, useEffect } from 'react';
import { Brain, Sparkles, CheckCircle, Loader } from 'lucide-react';

const ANALYSIS_STEPS = [
  'Ingesting TLE orbital data from Space-Track API...',
  'Running U-Net segmentation on latest orbital imagery...',
  'Computing conjunction assessments for 8,942 active satellites...',
  'Propagating debris trajectories using SGP4 model...',
  'Analyzing collision probability with Monte Carlo simulation...',
  'Generating avoidance maneuver recommendations...',
  'Risk assessment complete. Dashboard updated.',
];

export default function AIAnalysis() {
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (step < ANALYSIS_STEPS.length - 1) {
      const delay = 800 + Math.random() * 1200;
      const timer = setTimeout(() => setStep(s => s + 1), delay);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setIsComplete(true), 600);
    }
  }, [step]);

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'rgba(167,139,250,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Brain size={18} color="#a78bfa" />
        </div>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            AI Analysis Engine
            <Sparkles size={14} color="#fbbf24" />
          </h3>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Deep Learning Pipeline Status
          </span>
        </div>
        {isComplete && (
          <span className="badge badge--success" style={{ marginLeft: 'auto' }}>
            <CheckCircle size={12} /> Complete
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {ANALYSIS_STEPS.map((text, i) => {
          const isDone = i < step;
          const isCurrent = i === step && !isComplete;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 10px', borderRadius: 8,
              background: isCurrent ? 'rgba(167,139,250,0.08)' : 'transparent',
              transition: 'all 0.3s',
              opacity: i > step ? 0.3 : 1,
            }}>
              {isDone || isComplete ? (
                <CheckCircle size={14} color="#34d399" />
              ) : isCurrent ? (
                <Loader size={14} color="#a78bfa" style={{ animation: 'orbit-spin 1s linear infinite' }} />
              ) : (
                <div style={{
                  width: 14, height: 14, borderRadius: '50%',
                  border: '1.5px solid var(--text-muted)',
                }} />
              )}
              <span className="mono" style={{
                fontSize: 11,
                color: isDone || isComplete ? '#34d399' : isCurrent ? '#a78bfa' : 'var(--text-muted)',
              }}>
                {text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Model info */}
      <div style={{
        marginTop: 16, paddingTop: 12,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12,
      }}>
        <MiniStat label="Model" value="ViT-L/16" />
        <MiniStat label="Accuracy" value="97.3%" />
        <MiniStat label="Latency" value="12ms" />
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
      <div className="mono" style={{ fontSize: 14, fontWeight: 600, color: '#38bdf8' }}>{value}</div>
    </div>
  );
}
