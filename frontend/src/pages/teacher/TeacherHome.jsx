import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend, Filler);

const ALERTS = [
  { student: 'Mike Thompson', score: 0.82, topic: 'Topic Switching', time: '2h ago', class: '11A' },
  { student: 'Alex Carter', score: 0.78, topic: 'Algebra Concepts', time: '5h ago', class: '10A' },
];

const STUDENTS = [
  { name: 'Alex Carter', score: 0.78, trend: 'up', lastTest: '74%', sessions: 12 },
  { name: 'Sarah Lee', score: 0.45, trend: 'stable', lastTest: '82%', sessions: 9 },
  { name: 'Mike Thompson', score: 0.82, trend: 'up', lastTest: '61%', sessions: 15 },
  { name: 'Priya Patel', score: 0.23, trend: 'down', lastTest: '91%', sessions: 11 },
  { name: 'James Wilson', score: 0.38, trend: 'stable', lastTest: '79%', sessions: 8 },
];

const scoreColor = (s) => s > 0.7 ? '#ef4444' : s > 0.5 ? '#f59e0b' : s > 0.3 ? '#06b6d4' : '#10b981';

export default function TeacherHome() {
  const driftData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      { label: 'Class 10A Avg Drift', data: [0.51, 0.55, 0.58, 0.53, 0.60, 0.57, 0.62], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#8b5cf6' },
      { label: 'Threshold', data: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7], borderColor: '#ef4444', borderDash: [5, 5], pointRadius: 0, borderWidth: 1.5 },
    ],
  };
  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { min: 0, max: 1, ticks: { color: '#64748b', stepSize: 0.2 }, grid: { color: 'rgba(255,255,255,0.04)' } } } };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Teacher Dashboard</h1>
        <p style={{ color: '#64748b' }}>Class 10A • Mathematics</p>
      </div>

      {/* Drift Alerts */}
      {ALERTS.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          {ALERTS.map((a, i) => (
            <div key={i} className="alert-danger" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <div>
                  <span style={{ fontWeight: 700 }}>🚨 Drift Alert — {a.student}</span>
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem', marginLeft: '0.5rem' }}>Score: {a.score} | {a.topic} | Class {a.class}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{a.time}</span>
                <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}>Intervene</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Students', value: '38', color: '#8b5cf6' },
          { label: 'Avg Drift Score', value: '0.52', color: '#f59e0b' },
          { label: 'Tests Active', value: '3', color: '#06b6d4' },
          { label: 'Doubts Pending', value: '12', color: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>{s.label}</p>
            <p style={{ fontSize: '2rem', fontWeight: 800, color: s.color, marginTop: '0.25rem' }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>This Week's Drift Trend</h3>
          <div style={{ height: 200 }}><Line data={driftData} options={chartOpts} /></div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontWeight: 700, color: '#e2e8f0' }}>Students at a Glance</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {STUDENTS.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${scoreColor(s.score)}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: scoreColor(s.score), flexShrink: 0 }}>
                  {s.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f0' }}>{s.name}</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: scoreColor(s.score) }}>{s.score.toFixed(2)}</span>
                  </div>
                  <div className="drift-bar">
                    <div className="drift-bar-fill" style={{ width: `${s.score * 100}%`, background: scoreColor(s.score) }} />
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', flexShrink: 0 }}>{s.lastTest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
