import React from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const STATS = [
  { label: 'Total Students', value: '1,248', change: '+12%', color: '#6366f1', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
  { label: 'Total Teachers', value: '48', change: '+3%', color: '#8b5cf6', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
  { label: 'Active Classes', value: '32', change: '+5%', color: '#06b6d4', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> },
  { label: 'Tests Created', value: '156', change: '+28%', color: '#10b981', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg> },
  { label: 'Drift Alerts', value: '23', change: '-8%', color: '#ef4444', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
  { label: 'Avg Drift Score', value: '0.52', change: '+0.04', color: '#f59e0b', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
];

const atRiskStudents = [
  { name: 'Mike Thompson', class: '11th', score: 0.82, topic: 'Topic Switching', status: 'critical' },
  { name: 'Alex Carter', class: '10th', score: 0.78, topic: 'Algebra', status: 'high' },
  { name: 'Sarah Lee', class: '9th', score: 0.45, topic: 'Fatigue Patterns', status: 'medium' },
  { name: 'Priya Patel', class: '10th', score: 0.23, topic: 'Improving', status: 'low' },
];

const scoreColor = (s) => s > 0.7 ? '#ef4444' : s > 0.5 ? '#f59e0b' : s > 0.3 ? '#06b6d4' : '#10b981';
const scoreLabel = (s) => s > 0.7 ? 'badge-red' : s > 0.5 ? 'badge-yellow' : s > 0.3 ? 'badge-blue' : 'badge-green';
const scoreStatus = (s) => s > 0.7 ? 'Critical' : s > 0.5 ? 'Moderate' : s > 0.3 ? 'Low' : 'Good';

export default function AdminHome() {
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      { label: 'Avg Drift Score', data: [0.42, 0.48, 0.51, 0.46, 0.54, 0.52, 0.50], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#6366f1' },
      { label: 'Interventions', data: [8, 12, 15, 10, 18, 16, 14], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#10b981', yAxisID: 'y1' },
    ],
  };

  const barData = {
    labels: ['10A', '10B', '11A', '11B', '9A', '9B'],
    datasets: [
      { label: 'High Drift (>0.7)', data: [3, 4, 5, 2, 2, 3], backgroundColor: 'rgba(239,68,68,0.7)', borderRadius: 6 },
      { label: 'Medium Drift', data: [7, 6, 8, 5, 4, 6], backgroundColor: 'rgba(245,158,11,0.7)', borderRadius: 6 },
      { label: 'Low Drift', data: [12, 14, 10, 16, 18, 14], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 6 },
    ],
  };

  const doughnutData = {
    labels: ['Math', 'Science', 'Language', 'Social Studies', 'Computer'],
    datasets: [{ data: [32, 25, 18, 14, 11], backgroundColor: ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'], borderWidth: 0, hoverOffset: 8 }],
  };

  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 12 } } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } } } };
  const barOpts = { ...chartOpts, plugins: { ...chartOpts.plugins, tooltip: { mode: 'index' } } };
  const doughnutOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8', padding: 16, font: { size: 12 } } } }, cutout: '65%' };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>System Overview</h1>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>Welcome back — here's your platform at a glance</p>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {STATS.map((s, i) => (
          <div key={i} className="stat-card animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f1f5f9', marginTop: '0.25rem', letterSpacing: '-0.02em' }}>{s.value}</p>
                <span style={{ fontSize: '0.75rem', color: s.change.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 600 }}>{s.change} this month</span>
              </div>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}22`, border: `1px solid ${s.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: '#e2e8f0' }}>Drift Score Trends</h3>
          <div style={{ height: 220 }}>
            <Line data={lineData} options={{ ...chartOpts, scales: { ...chartOpts.scales, y1: { type: 'linear', position: 'right', ticks: { color: '#64748b' }, grid: { display: false } } } }} />
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: '#e2e8f0' }}>Subjects at Risk</h3>
          <div style={{ height: 220 }}>
            <Doughnut data={doughnutData} options={doughnutOpts} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: '#e2e8f0' }}>Drift Distribution by Class</h3>
          <div style={{ height: 200 }}>
            <Bar data={barData} options={barOpts} />
          </div>
        </div>

        {/* At-risk students */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontWeight: 700, color: '#e2e8f0' }}>At-Risk Students</h3>
            <span className="badge badge-red">4 flagged</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {atRiskStudents.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${scoreColor(s.score)}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: scoreColor(s.score), flexShrink: 0 }}>
                  {s.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0' }}>{s.name}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: scoreColor(s.score) }}>{s.score.toFixed(2)}</span>
                  </div>
                  <div className="drift-bar">
                    <div className="drift-bar-fill" style={{ width: `${s.score * 100}%`, background: scoreColor(s.score) }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.2rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{s.topic}</span>
                    <span className={`badge ${scoreLabel(s.score)}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.5rem' }}>{scoreStatus(s.score)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
