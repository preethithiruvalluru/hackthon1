import React from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const scoreColor = (s) => s > 0.7 ? '#ef4444' : s > 0.5 ? '#f59e0b' : s > 0.3 ? '#06b6d4' : '#10b981';
const scoreLabel = (s) => s > 0.7 ? 'Critical' : s > 0.5 ? 'Moderate' : s > 0.3 ? 'Monitor' : 'Great!';

const UPCOMING = [
  { title: 'Mid Term Mathematics Quiz', date: 'Mar 20, 2026', time: '10:00 AM', duration: 45, questions: 20, class: '10A' },
  { title: 'Trigonometry Practice Test', date: 'Mar 25, 2026', time: '2:00 PM', duration: 30, questions: 15, class: '10A' },
];

const LEADERBOARD = [
  { rank: 1, name: 'Priya Patel', score: 94, badge: '🥇' },
  { rank: 2, name: 'Sarah Lee', score: 87, badge: '🥈' },
  { rank: 3, name: 'James Wilson', score: 82, badge: '🥉' },
  { rank: 4, name: 'Alex Carter', score: 74, badge: '' },
  { rank: 5, name: 'Mike Thompson', score: 65, badge: '' },
];

export default function StudentHome() {
  const driftScore = 0.78;

  const driftHistory = {
    labels: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
    datasets: [
      { label: 'Drift Score', data: [0.65, 0.71, 0.75, 0.77, 0.78], borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.1)', fill: true, tension: 0.4, pointRadius: 5, pointBackgroundColor: '#ef4444' },
      { label: 'Threshold', data: [0.7, 0.7, 0.7, 0.7, 0.7], borderColor: '#64748b', borderDash: [5, 5], pointRadius: 0, borderWidth: 1.5 },
    ],
  };

  const skillData = {
    labels: ['Algebra', 'Geometry', 'Trigonometry', 'Statistics'],
    datasets: [{ data: [45, 68, 55, 72], backgroundColor: ['rgba(239,68,68,0.7)', 'rgba(6,182,212,0.7)', 'rgba(245,158,11,0.7)', 'rgba(16,185,129,0.7)'], borderWidth: 0, hoverOffset: 6 }],
  };

  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { min: 0, max: 1, ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } } } };
  const doughnutOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 11 } } } }, cutout: '60%' };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Welcome back, Alex 👋</h1>
        <p style={{ color: '#64748b' }}>10th Grade • Class 10A</p>
      </div>

      {/* Drift Warning */}
      {driftScore > 0.7 && (
        <div className="alert-danger" style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" style={{ flexShrink: 0, marginTop: '0.1rem' }}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>Learning Alert — Concept Drift Detected</div>
            <div style={{ fontSize: '0.85rem', color: '#fca5a5/80' }}>Your drift score ({driftScore}) is above the threshold. Your teacher has been notified and personalized help is available via EduBuddy.</div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {/* Drift Score Card */}
        <div className="stat-card">
          <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>My Drift Score</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', margin: '0.5rem 0' }}>
            <p style={{ fontSize: '2.5rem', fontWeight: 900, color: scoreColor(driftScore), letterSpacing: '-0.03em' }}>{driftScore}</p>
            <p style={{ color: scoreColor(driftScore), fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>{scoreLabel(driftScore)}</p>
          </div>
          <div className="drift-bar"><div className="drift-bar-fill" style={{ width: `${driftScore * 100}%`, background: scoreColor(driftScore) }} /></div>
        </div>
        <div className="stat-card">
          <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tests Completed</p>
          <p style={{ fontSize: '2.5rem', fontWeight: 900, color: '#06b6d4', marginTop: '0.5rem', letterSpacing: '-0.03em' }}>5</p>
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Avg score: 74%</p>
        </div>
        <div className="stat-card">
          <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Study Streak</p>
          <p style={{ fontSize: '2.5rem', fontWeight: 900, color: '#f59e0b', marginTop: '0.5rem', letterSpacing: '-0.03em' }}>🔥 7</p>
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Days in a row</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>My Drift Score Trend</h3>
          <div style={{ height: 190 }}><Line data={driftHistory} options={chartOpts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Topic Mastery</h3>
          <div style={{ height: 190 }}><Doughnut data={skillData} options={doughnutOpts} /></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {/* Upcoming tests */}
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>📅 Upcoming Tests</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {UPCOMING.map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.75rem', background: 'rgba(6,182,212,0.05)', borderRadius: 10, border: '1px solid rgba(6,182,212,0.15)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(6,182,212,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.85rem', color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</p>
                  <p style={{ fontSize: '0.73rem', color: '#64748b' }}>{t.date} · {t.time} · {t.duration} min · {t.questions} Qs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>🏆 Class Leaderboard</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {LEADERBOARD.map(l => (
              <div key={l.rank} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', borderRadius: 8, background: l.name === 'Alex Carter' ? 'rgba(6,182,212,0.08)' : 'transparent', border: l.name === 'Alex Carter' ? '1px solid rgba(6,182,212,0.2)' : '1px solid transparent' }}>
                <span style={{ width: 24, fontWeight: 800, fontSize: '0.85rem', color: l.rank <= 3 ? '#f59e0b' : '#64748b' }}>{l.badge || `#${l.rank}`}</span>
                <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: 600, color: l.name === 'Alex Carter' ? '#06b6d4' : '#e2e8f0' }}>{l.name} {l.name === 'Alex Carter' && '(You)'}</span>
                <span style={{ fontWeight: 800, color: '#e2e8f0', fontSize: '0.9rem' }}>{l.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
