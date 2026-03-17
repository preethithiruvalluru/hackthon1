import React, { useState } from 'react';
import { Line, Radar, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } } } };

// ─── Learning Garden ────────────────────────────────────
const PLANTS = [
  { topic: 'Algebra', mastery: 45, emoji: '🌱', label: 'Seedling' },
  { topic: 'Geometry', mastery: 68, emoji: '🌿', label: 'Growing' },
  { topic: 'Trigonometry', mastery: 55, emoji: '🌱', label: 'Seedling' },
  { topic: 'Statistics', mastery: 82, emoji: '🌳', label: 'Thriving' },
  { topic: 'Calculus', mastery: 30, emoji: '🌰', label: 'Seed' },
];
const gardenBg = (m) => m >= 80 ? 'rgba(16,185,129,0.15)' : m >= 60 ? 'rgba(6,182,212,0.12)' : m >= 40 ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.1)';
const gardenBorder = (m) => m >= 80 ? 'rgba(16,185,129,0.4)' : m >= 60 ? 'rgba(6,182,212,0.3)' : m >= 40 ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)';
const gardenColor = (m) => m >= 80 ? '#10b981' : m >= 60 ? '#06b6d4' : m >= 40 ? '#f59e0b' : '#ef4444';

// ─── Drift Temperature Map ──────────────────────────────
const DRIFT_TOPICS = [
  { topic: 'Quadratic Eq.', drift: 0.82, color: '#ef4444' },
  { topic: 'Trigonometry', drift: 0.61, color: '#f59e0b' },
  { topic: 'Coordinate Geo.', drift: 0.45, color: '#06b6d4' },
  { topic: 'Statistics', drift: 0.22, color: '#10b981' },
  { topic: 'Sets & Logic', drift: 0.38, color: '#06b6d4' },
  { topic: 'Calculus Intro', drift: 0.75, color: '#ef4444' },
];

export default function StudentAnalytics() {
  const [view, setView] = useState('garden');

  const progressData = {
    labels: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
    datasets: [
      { label: 'Score %', data: [62, 68, 65, 72, 74], borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.1)', fill: true, tension: 0.4, pointRadius: 6, pointBackgroundColor: '#06b6d4' },
    ],
  };

  const radarData = {
    labels: ['Accuracy', 'Speed', 'Consistency', 'Engagement', 'Retention'],
    datasets: [{ label: 'You', data: [55, 65, 48, 70, 52], borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.15)', pointRadius: 5, pointBackgroundColor: '#06b6d4' }],
  };

  const radarOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { r: { ticks: { backdropColor: 'transparent', color: '#64748b', stepSize: 20 }, grid: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#94a3b8', font: { size: 11 } }, min: 0, max: 100 } } };

  const timeData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ label: 'Study Time (min)', data: [45, 60, 30, 75, 50, 90, 40], backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 6 }],
  };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>My Progress & Analytics</h1>
        <p style={{ color: '#64748b' }}>Track your learning journey with interactive visualizations</p>
      </div>

      {/* Visual toggle tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {[{ key: 'garden', label: '🌱 Learning Garden' }, { key: 'temperature', label: '🌡️ Drift Temperature' }, { key: 'trajectory', label: '📈 3D Trajectory' }].map(t => (
          <button key={t.key} onClick={() => setView(t.key)} style={{ padding: '0.55rem 1rem', borderRadius: 8, border: `1px solid ${view === t.key ? '#06b6d4' : 'var(--border)'}`, background: view === t.key ? 'rgba(6,182,212,0.15)' : 'transparent', color: view === t.key ? '#06b6d4' : '#94a3b8', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s' }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Learning Garden */}
      {view === 'garden' && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.5rem' }}>🌱 Learning Garden</h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Each topic grows like a plant as you master it</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
            {PLANTS.map((p, i) => (
              <div key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 0.1}s`, textAlign: 'center', padding: '1.25rem 0.75rem', borderRadius: 14, background: gardenBg(p.mastery), border: `1px solid ${gardenBorder(p.mastery)}`, transition: 'all 0.3s' }}>
                <div style={{ fontSize: '2.8rem', marginBottom: '0.5rem', animation: p.mastery >= 60 ? 'float 3s ease-in-out infinite' : 'none', animationDelay: `${i * 0.4}s` }}>{p.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#e2e8f0', marginBottom: '0.2rem' }}>{p.topic}</div>
                <div style={{ fontSize: '0.72rem', color: gardenColor(p.mastery), fontWeight: 600, marginBottom: '0.5rem' }}>{p.label}</div>
                <div className="drift-bar" style={{ height: 8, borderRadius: 4 }}>
                  <div className="drift-bar-fill" style={{ width: `${p.mastery}%`, background: gardenColor(p.mastery), borderRadius: 4 }} />
                </div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.3rem', fontWeight: 700 }}>{p.mastery}%</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drift Temperature Map */}
      {view === 'temperature' && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.5rem' }}>🌡️ Drift Temperature Map</h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Color-coded mastery map — warmer = higher concept drift</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
            {DRIFT_TOPICS.map((d, i) => (
              <div key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 0.08}s`, borderRadius: 12, padding: '1.25rem', background: `linear-gradient(135deg, ${d.color}18, ${d.color}08)`, border: `1px solid ${d.color}44`, transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ fontWeight: 700, color: '#e2e8f0', fontSize: '0.9rem' }}>{d.topic}</div>
                  <div style={{ fontSize: '1.5rem' }}>{d.drift > 0.7 ? '🔴' : d.drift > 0.5 ? '🟡' : d.drift > 0.3 ? '🔵' : '🟢'}</div>
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: d.color, marginBottom: '0.5rem' }}>{d.drift.toFixed(2)}</div>
                <div className="drift-bar" style={{ height: 8, borderRadius: 4 }}>
                  <div className="drift-bar-fill" style={{ width: `${d.drift * 100}%`, background: d.color, borderRadius: 4 }} />
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '0.4rem' }}>
                  {d.drift > 0.7 ? '⚠️ Needs attention' : d.drift > 0.5 ? '📝 Review recommended' : d.drift > 0.3 ? '✅ On track' : '🎯 Mastered'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3D Learning Trajectory (simplified as layered chart) */}
      {view === 'trajectory' && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.5rem' }}>📈 Learning Trajectory</h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1rem' }}>Your progress path over time</p>
          <div style={{ position: 'relative' }}>
            {/* Visual 3D-like path */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: 200, padding: '0 1rem', marginBottom: '1rem' }}>
              {[{ week: 'W1', score: 62, drift: 0.65 }, { week: 'W2', score: 68, drift: 0.71 }, { week: 'W3', score: 65, drift: 0.75 }, { week: 'W4', score: 72, drift: 0.77 }, { week: 'W5', score: 74, drift: 0.78 }].map((w, i) => (
                <div key={i} className="animate-fadeIn" style={{ flex: 1, animationDelay: `${i * 0.1}s`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Score</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#06b6d4' }}>{w.score}%</div>
                  <div style={{ width: '100%', borderRadius: 8, background: `linear-gradient(to top, rgba(6,182,212,0.5), rgba(99,102,241,0.3))`, height: `${w.score * 1.8}px`, transition: 'height 0.8s ease', animation: 'grow 0.8s ease forwards', transformOrigin: 'bottom', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)', width: 12, height: 12, borderRadius: '50%', background: '#06b6d4', border: '2px solid #0f172a' }} />
                  </div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: w.drift > 0.7 ? '#ef4444' : '#f59e0b', marginTop: '0.2rem' }}>↑{w.drift}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>{w.week}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Test Score Progression</h3>
          <div style={{ height: 200 }}><Line data={progressData} options={chartOpts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Performance Radar</h3>
          <div style={{ height: 200 }}><Radar data={radarData} options={radarOpts} /></div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Weekly Study Time</h3>
        <div style={{ height: 180 }}><Bar data={timeData} options={chartOpts} /></div>
      </div>
    </div>
  );
}
