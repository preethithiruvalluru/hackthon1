import React from 'react';
import { Bar, Line, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } } } };

export default function AdminAnalytics() {
  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
    datasets: [
      { label: '10A Avg Score', data: [72, 68, 74, 71, 69, 75, 78, 76], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,.1)', fill: true, tension: 0.4 },
      { label: '10B Avg Score', data: [70, 73, 71, 68, 72, 74, 73, 77], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,.08)', fill: true, tension: 0.4 },
      { label: '11A Avg Score', data: [65, 63, 68, 70, 66, 71, 73, 72], borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,.08)', fill: true, tension: 0.4 },
    ],
  };

  const driftOverTime = {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    datasets: [
      { label: 'Critical (>0.7)', data: [5, 8, 12, 10, 14, 18, 23], backgroundColor: 'rgba(239,68,68,.7)', borderRadius: 5 },
      { label: 'Moderate (0.4-0.7)', data: [15, 18, 20, 17, 22, 25, 30], backgroundColor: 'rgba(245,158,11,.7)', borderRadius: 5 },
    ],
  };

  const radarData = {
    labels: ['Accuracy', 'Speed', 'Consistency', 'Engagement', 'Retention', 'Topic Mastery'],
    datasets: [
      { label: 'Class 10A', data: [72, 65, 78, 68, 74, 70], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.15)', pointBackgroundColor: '#6366f1', pointRadius: 4 },
      { label: 'Class 11A', data: [63, 70, 65, 72, 60, 68], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', pointBackgroundColor: '#f59e0b', pointRadius: 4 },
    ],
  };

  const radarOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { r: { ticks: { color: '#64748b', backdropColor: 'transparent', stepSize: 20 }, grid: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#94a3b8', font: { size: 11 } }, min: 0, max: 100 } } };

  const INSIGHTS = [
    { title: 'Highest Drift Class', value: '11th Grade A', sub: 'Avg drift 0.61 — 5 students critical', color: '#ef4444' },
    { title: 'Most Improved', value: 'Priya Patel', sub: 'Drift reduced from 0.71 to 0.23', color: '#10b981' },
    { title: 'Peak Fatigue Time', value: '3-4 PM Slot', sub: 'Sessions show 48% higher drift', color: '#f59e0b' },
    { title: 'Intervention Success', value: '78%', sub: 'Students improved after intervention', color: '#6366f1' },
  ];

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>System Analytics</h1>
        <p style={{ color: '#64748b' }}>Platform-wide performance and drift insights</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {INSIGHTS.map((ins, i) => (
          <div key={i} className="stat-card">
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `${ins.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ins.color} strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{ins.title}</p>
            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f1f5f9', margin: '0.2rem 0' }}>{ins.value}</p>
            <p style={{ fontSize: '0.72rem', color: '#64748b' }}>{ins.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Class Performance Trends</h3>
          <div style={{ height: 220 }}><Line data={performanceData} options={chartOpts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Drift Alerts Over Time</h3>
          <div style={{ height: 220 }}><Bar data={driftOverTime} options={chartOpts} /></div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Multi-Dimensional Class Comparison</h3>
        <div style={{ height: 280 }}><Radar data={radarData} options={radarOpts} /></div>
      </div>
    </div>
  );
}
