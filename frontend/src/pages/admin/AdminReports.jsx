import React from 'react';

const REPORTS = [
  { name: 'Monthly Drift Score Report', date: 'March 2026', size: '1.2 MB', type: 'PDF', icon: '📄', color: '#ef4444' },
  { name: 'Student Performance Summary', date: 'Q1 2026', size: '856 KB', type: 'Excel', icon: '📊', color: '#10b981' },
  { name: 'Intervention Effectiveness', date: 'Feb 2026', size: '640 KB', type: 'PDF', icon: '📄', color: '#ef4444' },
  { name: 'Class-wise Analytics', date: 'Feb 2026', size: '1.8 MB', type: 'Excel', icon: '📊', color: '#10b981' },
  { name: 'Alert & Notification Log', date: 'Jan 2026', size: '320 KB', type: 'PDF', icon: '📄', color: '#ef4444' },
];

export default function AdminReports() {
  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Reports</h1>
          <p style={{ color: '#64748b' }}>Download and export platform reports</p>
        </div>
        <button className="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Generate Report
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Export Full Report</p>
            <p style={{ color: '#e2e8f0', fontWeight: 600 }}>PDF — Entire System Analytics</p>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem' }}>Includes all student data and drift scores</p>
          </div>
          <button className="btn-primary" style={{ marginLeft: 'auto', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export PDF
          </button>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Export Data</p>
            <p style={{ color: '#e2e8f0', fontWeight: 600 }}>Excel — Raw Analytics Data</p>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem' }}>CSV/Excel format for further analysis</p>
          </div>
          <button className="btn-primary" style={{ marginLeft: 'auto', flexShrink: 0, background: 'linear-gradient(135deg, #10b981, #059669)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export Excel
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontWeight: 700, color: '#e2e8f0' }}>Recent Reports</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr><th>Report Name</th><th>Period</th><th>Type</th><th>Size</th><th>Action</th></tr>
          </thead>
          <tbody>
            {REPORTS.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `${r.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>{r.icon}</div>
                    <span style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.875rem' }}>{r.name}</span>
                  </div>
                </td>
                <td style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{r.date}</td>
                <td><span className={`badge ${r.type === 'PDF' ? 'badge-red' : 'badge-green'}`}>{r.type}</span></td>
                <td style={{ color: '#64748b', fontSize: '0.85rem' }}>{r.size}</td>
                <td>
                  <button style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 6, padding: '0.3rem 0.8rem', color: '#818cf8', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
