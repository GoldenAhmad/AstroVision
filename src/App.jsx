import { useState, useEffect, Suspense } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import StatsPanel from './components/StatsPanel';
import GlobeView from './components/GlobeView';
import AlertsPanel from './components/AlertsPanel';
import AIAnalysis from './components/AIAnalysis';
import DebrisCatalog from './components/DebrisCatalog';
import SatelliteDetail from './components/SatelliteDetail';
import ManeuverPlanner from './components/ManeuverPlanner';
import LiveTelemetry from './components/LiveTelemetry';
import { DebrisTrendChart, RiskDistributionChart, OrbitDistributionChart } from './components/Charts';
import {
  getAllSatellitePositions,
  generateAlerts,
  getDebrisCatalog,
  getOrbitStats,
} from './utils/satelliteData';
import { Globe, Crosshair, Rocket, Zap, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

import './App.css';

function App() {
  const [satellites, setSatellites] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [debris, setDebris] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSat, setSelectedSat] = useState(null);
  const [maneuverTarget, setManeuverTarget] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(2);

  useEffect(() => {
    setSatellites(getAllSatellitePositions());
    setAlerts(generateAlerts());
    setDebris(getDebrisCatalog());
    setStats(getOrbitStats());
    const t = setInterval(() => setSatellites(getAllSatellitePositions()), 10000);
    return () => clearInterval(t);
  }, []);

  const handleSelectSatellite = (sat) => setSelectedSat(sat);
  const handleManeuver = (alertOrSat) => setManeuverTarget(alertOrSat);

  return (
    <div className="app-root">
      <Header alertCount={alerts.filter(a => a.level === 'critical').length} />

      <div className="app-body">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="main-content">
          {/* ======= OVERVIEW ======= */}
          {activeTab === 'overview' && (
            <>
              <div className="page-title">
                <div>
                  <h2>
                    <Globe size={22} color="var(--cyan)" />
                    Mission Overview
                  </h2>
                  <p>Real-time orbital monitoring & collision detection dashboard</p>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm">
                    <Maximize2 size={14} /> Full Screen
                  </button>
                </div>
              </div>

              <StatsPanel stats={stats} />

              <div className="dashboard-grid">
                {/* 3D Globe */}
                <div className="glass globe-wrapper">
                  <div className="globe-hud">
                    <div className="globe-hud-item">
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
                      ORBITAL VIEW — LIVE
                    </div>
                    <div className="globe-hud-item">
                      Tracked: {satellites.length} objects
                    </div>
                  </div>

                  {/* Zoom Controls */}
                  <div className="globe-controls">
                    <button className="globe-zoom-btn" onClick={() => setZoomLevel(z => Math.min(4, z + 0.5))}>
                      <ZoomIn size={16} />
                    </button>
                    <button className="globe-zoom-btn" onClick={() => setZoomLevel(z => Math.max(0, z - 0.5))}>
                      <ZoomOut size={16} />
                    </button>
                  </div>

                  <Suspense fallback={<GlobeLoader />}>
                    <GlobeView
                      satellites={satellites}
                      onSelectSatellite={handleSelectSatellite}
                      zoomLevel={zoomLevel}
                    />
                  </Suspense>
                </div>

                {/* Alerts Panel */}
                <AlertsPanel
                  alerts={alerts}
                  onViewDetail={(a) => {
                    const sat = satellites.find(s => s.name === a.object1);
                    if (sat) setSelectedSat(sat);
                  }}
                  onManeuver={handleManeuver}
                />
              </div>

              <AIAnalysis />
            </>
          )}

          {/* ======= TRACKING ======= */}
          {activeTab === 'tracking' && (
            <>
              <div className="page-title">
                <div>
                  <h2><Crosshair size={22} color="var(--green)" /> Object Tracking</h2>
                  <p>Click any satellite on the globe to view detailed orbital data</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, minHeight: 600 }}>
                <div className="glass globe-wrapper">
                  <div className="globe-hud">
                    <div className="globe-hud-item">
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 6px var(--cyan)' }} />
                      TRACKING MODE
                    </div>
                  </div>
                  <div className="globe-controls">
                    <button className="globe-zoom-btn" onClick={() => setZoomLevel(z => Math.min(4, z + 0.5))}><ZoomIn size={16} /></button>
                    <button className="globe-zoom-btn" onClick={() => setZoomLevel(z => Math.max(0, z - 0.5))}><ZoomOut size={16} /></button>
                  </div>
                  <Suspense fallback={<GlobeLoader />}>
                    <GlobeView satellites={satellites} onSelectSatellite={handleSelectSatellite} zoomLevel={zoomLevel} />
                  </Suspense>
                </div>

                {/* Satellite list */}
                <div className="glass-card" style={{ overflow: 'auto' }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Active Objects</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {satellites.map((sat, i) => (
                      <div
                        key={i}
                        onClick={() => setSelectedSat(sat)}
                        style={{
                          padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                          background: selectedSat?.name === sat.name ? 'rgba(56,189,248,0.08)' : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${selectedSat?.name === sat.name ? 'var(--border-glow)' : 'var(--border-subtle)'}`,
                          cursor: 'pointer', transition: 'all 0.2s',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{
                              width: 8, height: 8, borderRadius: '50%',
                              background: sat.name?.includes('DEB') ? 'var(--red)' : 'var(--green)',
                              boxShadow: `0 0 6px ${sat.name?.includes('DEB') ? 'var(--red)' : 'var(--green)'}`,
                            }} />
                            <span style={{ fontSize: 13, fontWeight: 500 }}>{sat.name}</span>
                          </div>
                          <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                            {sat.alt?.toFixed(0)} km
                          </span>
                        </div>
                        <div className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 4, marginLeft: 16 }}>
                          {sat.lat?.toFixed(2)}° / {sat.lng?.toFixed(2)}° • {sat.velocity?.toFixed(2)} km/s
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ======= CATALOG ======= */}
          {activeTab === 'catalog' && (
            <>
              <div className="page-title">
                <div>
                  <h2><Zap size={22} color="var(--orange)" /> Debris Catalog</h2>
                  <p>Complete catalog of tracked debris objects with risk assessment</p>
                </div>
              </div>
              <DebrisCatalog debris={debris} onSelect={handleSelectSatellite} />
            </>
          )}

          {/* ======= ANALYTICS ======= */}
          {activeTab === 'analytics' && stats && (
            <>
              <div className="page-title">
                <div>
                  <h2>📊 Analytics & Intelligence</h2>
                  <p>Historical trends, risk distribution, and orbital density analysis</p>
                </div>
              </div>
              <div className="charts-grid">
                <div className="chart-full">
                  <DebrisTrendChart data={stats.debrisTrend} />
                </div>
                <RiskDistributionChart data={stats.riskDistribution} />
                <OrbitDistributionChart data={stats.debrisByOrbit} />
              </div>
            </>
          )}

          {/* ======= AI ENGINE ======= */}
          {activeTab === 'ai' && (
            <>
              <div className="page-title">
                <div>
                  <h2>🧠 AI Analysis Engine</h2>
                  <p>Deep learning pipeline for debris detection and trajectory prediction</p>
                </div>
              </div>
              <AIAnalysis />
            </>
          )}

          {/* ======= MANEUVER ======= */}
          {activeTab === 'maneuver' && (
            <>
              <div className="page-title">
                <div>
                  <h2><Rocket size={22} color="var(--purple)" /> Maneuver Planning</h2>
                  <p>Select a critical alert below to plan an avoidance maneuver</p>
                </div>
              </div>
              <div className="glass-card">
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Alerts Requiring Action</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {alerts.filter(a => a.level === 'critical' || a.level === 'high').map(a => (
                    <div key={a.id} className={`alert-item alert-item--${a.level}`}
                      onClick={() => setManeuverTarget(a)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 500 }}>{a.object1} ↔ {a.object2}</div>
                          <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                            Miss: {a.distance} km — Prob: {a.probability}% — TCA: {a.timeToClosest}
                          </div>
                        </div>
                        <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); setManeuverTarget(a); }}>
                          <Rocket size={13} /> Plan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ======= TELEMETRY ======= */}
          {activeTab === 'telemetry' && (
            <>
              <div className="page-title">
                <div>
                  <h2>📡 Live Telemetry</h2>
                  <p>Real-time platform health and system performance metrics</p>
                </div>
              </div>
              <LiveTelemetry />
            </>
          )}

          {/* ======= SHIELD ======= */}
          {activeTab === 'shield' && (
            <>
              <div className="page-title">
                <div>
                  <h2>🛡️ Orbital Shield Status</h2>
                  <p>Overall orbital safety assessment and protection status</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
                <ShieldCard title="LEO Protection" level={87} color="var(--cyan)" threats={12} safe={342} />
                <ShieldCard title="MEO Protection" level={95} color="var(--purple)" threats={3} safe={156} />
                <ShieldCard title="GEO Protection" level={99} color="var(--amber)" threats={1} safe={89} />
              </div>
              <div className="glass-card">
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Automated Response Log</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { time: '16:42 UTC', event: 'Collision avoidance maneuver executed for ISS', status: 'success' },
                    { time: '14:18 UTC', event: 'New debris cataloged from COSMOS 2251 breakup', status: 'info' },
                    { time: '11:05 UTC', event: 'TLE update processed — 847 objects refreshed', status: 'info' },
                    { time: '08:33 UTC', event: 'Critical conjunction alert: STARLINK-1007 / DEB-0023', status: 'warning' },
                    { time: '06:12 UTC', event: 'AI model retrained with latest observation data', status: 'success' },
                  ].map((log, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255,255,255,0.02)',
                    }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--text-dim)', flexShrink: 0, width: 70 }}>{log.time}</span>
                      <span style={{
                        width: 8, height: 8, borderRadius: '50%',
                        background: log.status === 'success' ? 'var(--green)' : log.status === 'warning' ? 'var(--amber)' : 'var(--cyan)',
                        flexShrink: 0,
                      }} />
                      <span style={{ fontSize: 13 }}>{log.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Detail Panel (slide-in) */}
      {selectedSat && (
        <SatelliteDetail
          satellite={selectedSat}
          onClose={() => setSelectedSat(null)}
          onManeuver={(sat) => {
            setManeuverTarget({ object1: sat.name, distance: '1.34', probability: '87.30', timeToClosest: '2h 14m' });
          }}
        />
      )}

      {/* Maneuver Planner Modal */}
      {maneuverTarget && (
        <ManeuverPlanner
          satellite={{ name: maneuverTarget.object1 }}
          alert={maneuverTarget}
          onClose={() => setManeuverTarget(null)}
          onConfirm={() => setManeuverTarget(null)}
        />
      )}

      {/* Footer */}
      <footer style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 28px',
        borderTop: '1px solid var(--border-subtle)',
        color: 'var(--text-dim)',
        fontSize: 11,
        background: 'rgba(5,10,24,0.6)',
        zIndex: 1,
      }}>
        <span>AstroVision © 2026 — SPACETHON KFUPM</span>
        <span className="mono">SGP4 Engine • ViT-L/16 • U-Net v3 • Supabase</span>
      </footer>
    </div>
  );
}

function GlobeLoader() {
  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 12,
      color: 'var(--text-muted)',
    }}>
      <div style={{ width: 40, height: 40, border: '3px solid var(--border-glass)', borderTopColor: 'var(--cyan)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <span style={{ fontSize: 12 }}>Initializing 3D Orbital View...</span>
    </div>
  );
}

function ShieldCard({ title, level, color, threats, safe }) {
  return (
    <div className="glass-card">
      <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color }}>{title}</h4>
      <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 16px' }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
          <circle cx="60" cy="60" r="52" fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={`${level * 3.27} 327`}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dasharray 1s ease' }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <span className="mono" style={{ fontSize: 28, fontWeight: 700, color }}>{level}%</span>
          <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>Protected</span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: 12 }}>
        <div style={{ textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: 'var(--red)' }}>{threats}</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 10 }}>Active Threats</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: 'var(--green)' }}>{safe}</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 10 }}>Safe Passages</div>
        </div>
      </div>
    </div>
  );
}

export default App;
