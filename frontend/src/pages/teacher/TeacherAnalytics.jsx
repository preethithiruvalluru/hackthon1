import React from 'react';
import { Radar, Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.04)' } } } };
const radarOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { r: { ticks: { backdropColor: 'transparent', color: '#64748b', stepSize: 20 }, grid: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#94a3b8', font: { size: 11 } }, min: 0, max: 100 } } };

// Topic Mastery Heatmap component
const TOPICS = ['Quadratic Eq.', 'Trigonometry', 'Coordinate Geo.', 'Statistics', 'Calculus'];
const STUDENTS_H = ['Alex C.', 'Sarah L.', 'Mike T.', 'Priya P.', 'James W.'];
const MASTERY = [
  [45, 62, 38, 55, 70],
  [78, 85, 72, 68, 80],
  [32, 45, 28, 41, 55],
  [91, 88, 95, 82, 87],
  [60, 72, 58, 65, 75],
];
const heatColor = (v) => {
  if (v >= 80) return { bg: 'rgba(16,185,129,0.7)', text: '#ecfdf5' };
  if (v >= 60) return { bg: 'rgba(6,182,212,0.5)', text: '#e0f7fa' };
  if (v >= 40) return { bg: 'rgba(245,158,11,0.5)', text: '#fffbeb' };
  return { bg: 'rgba(239,68,68,0.5)', text: '#fef2f2' };
};

export default function TeacherAnalytics() {
  const radarData = {
    labels: ['Accuracy', 'Speed', 'Engagement', 'Consistency', 'Retention'],
    datasets: [
      { label: 'Alex C.', data: [45, 60, 55, 42, 50], borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.1)', pointBackgroundColor: '#ef4444', pointRadius: 4 },
      { label: 'Priya P.', data: [91, 85, 88, 92, 87], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', pointBackgroundColor: '#10b981', pointRadius: 4 },
    ],
  };

  const driftTimeline = {
    labels: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
    datasets: [
      { label: 'Alex C.', data: [0.65, 0.71, 0.75, 0.78, 0.78], borderColor: '#ef4444', tension: 0.4, pointRadius: 5, pointBackgroundColor: '#ef4444' },
      { label: 'Sarah L.', data: [0.50, 0.48, 0.45, 0.46, 0.45], borderColor: '#f59e0b', tension: 0.4, pointRadius: 5, pointBackgroundColor: '#f59e0b' },
      { label: 'Mike T.', data: [0.60, 0.68, 0.75, 0.80, 0.82], borderColor: '#ef4444', tension: 0.4, pointRadius: 5, pointBackgroundColor: '#8b5cf6', borderDash: [5,3] },
      { label: 'Priya P.', data: [0.45, 0.38, 0.30, 0.25, 0.23], borderColor: '#10b981', tension: 0.4, pointRadius: 5, pointBackgroundColor: '#10b981' },
    ],
  };

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Class Analytics</h1>
        <p style={{ color: '#64748b' }}>Deep dive into student performance and concept drift</p>
      </div>

      {/* Topic Mastery Heatmap */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>📊 Topic Mastery Heatmap</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '4px', tableLayout: 'fixed' }}>
            <thead>
              <tr>
                <th style={{ color: '#64748b', fontSize: '0.75rem', textAlign: 'left', padding: '0.4rem', width: 90 }}>Student</th>
                {TOPICS.map(t => (
                  <th key={t} style={{ color: '#64748b', fontSize: '0.7rem', textAlign: 'center', padding: '0.4rem', fontWeight: 600 }}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STUDENTS_H.map((s, si) => (
                <tr key={si}>
                  <td style={{ color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 600, padding: '0.4rem' }}>{s}</td>
                  {MASTERY[si].map((v, ti) => {
                    const { bg, text } = heatColor(v);
                    return (
                      <td key={ti} style={{ background: bg, color: text, textAlign: 'center', borderRadius: 6, padding: '0.5rem', fontSize: '0.85rem', fontWeight: 700, transition: 'transform 0.15s' }}>
                        {v}%
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          {[{ label: 'Mastered (≥80)', color: 'rgba(16,185,129,0.7)' }, { label: 'Good (60-79)', color: 'rgba(6,182,212,0.5)' }, { label: 'Needs Work (40-59)', color: 'rgba(245,158,11,0.5)' }, { label: 'Critical (<40)', color: 'rgba(239,68,68,0.5)' }].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
              <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Drift Score Timeline</h3>
          <div style={{ height: 220 }}><Line data={driftTimeline} options={{ ...chartOpts, scales: { ...chartOpts.scales, y: { ...chartOpts.scales.y, min: 0, max: 1 } } }} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '1rem' }}>Performance Radar</h3>
          <div style={{ height: 220 }}><Radar data={radarData} options={radarOpts} /></div>
        </div>
      </div>
    </div>
  );
}
