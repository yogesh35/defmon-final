import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Clock, TimerReset } from 'lucide-react';

const formatTime = (seconds) => {
  if (seconds === null || seconds === undefined) return '--';
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${s}s`;
};

const MetricsCards = () => {
  const { authFetch } = useAuth();
  const [metrics, setMetrics] = useState({ mttd_seconds: 0, mttr_seconds: 0 });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await authFetch('/api/metrics');
        if (res.ok) {
          const data = await res.json();
          setMetrics(data);
        }
      } catch (err) {
        console.error("Failed to load metrics", err);
      }
    };
    
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, [authFetch]);

  return (
    <>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.75rem', borderRadius: '12px' }}>
            <Clock size={24} color="var(--accent-blue)" />
          </div>
          <div>
            <div className="text-sm text-secondary font-medium">Mean Time To Detect</div>
            <div className="text-xs text-muted">System log analysis speed</div>
          </div>
        </div>
        <div className="metric-value">{formatTime(metrics.mttd_seconds)}</div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.2)', padding: '0.75rem', borderRadius: '12px' }}>
            <TimerReset size={24} color="var(--closed)" />
          </div>
          <div>
            <div className="text-sm text-secondary font-medium">Mean Time To Respond</div>
            <div className="text-xs text-muted">SOAR action orchestration speed</div>
          </div>
        </div>
        <div className="metric-value">{formatTime(metrics.mttr_seconds)}</div>
      </div>
    </>
  );
};

export default MetricsCards;
