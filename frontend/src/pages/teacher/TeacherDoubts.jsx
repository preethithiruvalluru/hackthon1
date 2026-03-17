import React, { useState } from 'react';

const DOUBTS = [
  { id: 1, question: 'Why is quadratic formula used?', student: 'Alex C.', class: '10A', count: 34, answered: false, time: '2h ago', topic: 'Algebra' },
  { id: 2, question: 'Explain Pythagoras theorem step by step', student: 'Mike T.', class: '11A', count: 28, answered: false, time: '4h ago', topic: 'Geometry' },
  { id: 3, question: 'Difference between velocity and speed', student: 'Sarah L.', class: '9A', count: 42, answered: true, time: '1d ago', topic: 'Physics' },
  { id: 4, question: 'How to solve system of linear equations?', student: 'Priya P.', class: '10B', count: 19, answered: false, time: '3h ago', topic: 'Algebra' },
  { id: 5, question: 'What is the unit circle in trigonometry?', student: 'James W.', class: '10A', count: 22, answered: true, time: '2d ago', topic: 'Trigonometry' },
];

export default function TeacherDoubts() {
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = DOUBTS.filter(d => {
    if (filter === 'pending') return !d.answered;
    if (filter === 'answered') return d.answered;
    return true;
  });

  return (
    <div className="animate-fadeIn">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Doubt Management</h1>
          <p style={{ color: '#64748b' }}>Answer and manage student questions</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'pending', 'answered'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '0.45rem 0.9rem', borderRadius: 6, border: `1px solid ${filter === f ? '#8b5cf6' : 'var(--border)'}`, background: filter === f ? 'rgba(139,92,246,0.15)' : 'transparent', color: filter === f ? '#a78bfa' : '#64748b', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, textTransform: 'capitalize', transition: 'all 0.2s' }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map(d => (
            <div key={d.id} className="card" style={{ cursor: 'pointer', borderColor: selected?.id === d.id ? '#8b5cf6' : undefined, transition: 'all 0.2s' }} onClick={() => setSelected(d)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span className="badge badge-blue">{d.topic}</span>
                  {!d.answered && <span className="badge badge-yellow">Pending</span>}
                  {d.answered && <span className="badge badge-green">Answered</span>}
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{d.time}</span>
              </div>
              <p style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.4rem', fontSize: '0.9rem' }}>{d.question}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{d.student} · Class {d.class}</span>
                <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 600 }}>👥 {d.count} students asked</span>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="card animate-slideIn">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: 700, color: '#e2e8f0', fontSize: '1rem' }}>Reply to Doubt</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ background: 'rgba(139,92,246,0.06)', borderRadius: 10, padding: '1rem', marginBottom: '1rem', border: '1px solid rgba(139,92,246,0.2)' }}>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.3rem' }}>Question from {selected.student}</p>
              <p style={{ fontWeight: 600, color: '#e2e8f0' }}>{selected.question}</p>
            </div>
            <textarea className="input-field" style={{ minHeight: 160, resize: 'vertical', marginBottom: '1rem' }} placeholder="Type your detailed answer here..." value={reply} onChange={e => setReply(e.target.value)} />
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setSelected(null)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', background: 'linear-gradient(135deg, #8b5cf6, #6366f1)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                Send Reply
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
