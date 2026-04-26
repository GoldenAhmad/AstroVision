import { Globe, BarChart3, Table2, Brain, Shield, Rocket, Crosshair, Activity } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', icon: Globe, label: 'Overview' },
  { id: 'tracking', icon: Crosshair, label: 'Track' },
  { id: 'catalog', icon: Table2, label: 'Catalog' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'ai', icon: Brain, label: 'AI Engine' },
  { id: 'maneuver', icon: Rocket, label: 'Maneuver' },
];

const SECONDARY_ITEMS = [
  { id: 'telemetry', icon: Activity, label: 'Telemetry' },
  { id: 'shield', icon: Shield, label: 'Shield' },
];

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <nav className="sidebar">
      {NAV_ITEMS.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={`sidebar-btn ${activeTab === item.id ? 'sidebar-btn--active' : ''}`}
            onClick={() => onTabChange(item.id)}
            title={item.label}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}

      <div className="sidebar-divider" />

      {SECONDARY_ITEMS.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={`sidebar-btn ${activeTab === item.id ? 'sidebar-btn--active' : ''}`}
            onClick={() => onTabChange(item.id)}
            title={item.label}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
