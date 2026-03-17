import React, { useState } from 'react';

const CLASSES = [
  { id: 1, name: '10th Grade - A', teacher: 'Ms. Johnson', students: 38, testCount: 12, avgDrift: 0.52, subject: 'Mathematics' },
  { id: 2, name: '10th Grade - B', teacher: 'Mr. Garcia', students: 35, testCount: 10, avgDrift: 0.48, subject: 'Science' },
  { id: 3, name: '11th Grade - A', teacher: 'Ms. Kumar', students: 40, testCount: 15, avgDrift: 0.61, subject: 'Mathematics' },
  { id: 4, name: '11th Grade - B', teacher: 'Mr. Smith', students: 36, testCount: 9, avgDrift: 0.38, subject: 'Language' },
  { id: 5, name: '9th Grade - A', teacher: 'Ms. Chen', students: 42, testCount: 8, avgDrift: 0.44, subject: 'Social Studies' },
  { id: 6, name: '9th Grade - B', teacher: 'Mr. Williams', students: 39, testCount: 11, avgDrift: 0.55, subject: 'Science' },
];

const driftColor = (s) => s > 0.6 ? '#ef4444' : s > 0.4 ? '#f59e0b' : '#10b981';

export default function AdminClasses() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', teacher: '', subject: '', grade: '' });

  return (
    <div className="animate-fadeIn">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Classes</h1>
          <p style={{ color: '#64748b' }}>Manage and monitor all classes</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create Class
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {CLASSES.map((cls, i) => (
          <div key={cls.id} className="card animate-fadeIn" style={{ animationDelay: `${i * 0.07}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              </div>
              <span className="badge badge-blue">{cls.subject}</span>
            </div>
            <h3 style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.25rem' }}>{cls.name}</h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem' }}>Teacher: {cls.teacher}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '0.6rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#6366f1' }}>{cls.students}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Students</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '0.6rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#8b5cf6' }}>{cls.testCount}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Tests</div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Avg Drift Score</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: driftColor(cls.avgDrift) }}>{cls.avgDrift.toFixed(2)}</span>
              </div>
              <div className="drift-bar">
                <div className="drift-bar-fill" style={{ width: `${cls.avgDrift * 100}%`, background: driftColor(cls.avgDrift) }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Class Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card animate-fadeIn" style={{ width: 440, maxWidth: '95vw' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f1f5f9' }}>Create New Class</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '0.25rem' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Class Name</label>
                <input className="input-field" placeholder="e.g. 10th Grade - C" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Assign Teacher</label>
                <select className="input-field" value={form.teacher} onChange={e => setForm({...form, teacher: e.target.value})}>
                  <option value="">Select teacher...</option>
                  <option>Ms. Johnson</option><option>Mr. Garcia</option><option>Ms. Kumar</option><option>Mr. Smith</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Subject</label>
                <select className="input-field" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                  <option value="">Select subject...</option>
                  <option>Mathematics</option><option>Science</option><option>Language</option><option>Social Studies</option><option>Computer Science</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowModal(false)}>Create Class</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
