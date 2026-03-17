import React, { useState } from 'react';

const DOUBTS = [
  { id: 1, question: 'Difference between velocity and speed', count: 42, answers: 3, tags: ['Physics', 'Mechanics'], time: '2d ago', topAnswer: 'Velocity is a vector quantity (has direction), while speed is a scalar (magnitude only).' },
  { id: 2, question: 'Why is quadratic formula used?', count: 34, answers: 5, tags: ['Math', 'Algebra'], time: '3d ago', topAnswer: 'It solves any quadratic equation ax²+bx+c=0 directly when factoring is hard.' },
  { id: 3, question: 'Explain Pythagoras theorem', count: 28, answers: 4, tags: ['Math', 'Geometry'], time: '5d ago', topAnswer: 'In a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides: a²+b²=c².' },
  { id: 4, question: 'How to solve system of linear equations?', count: 19, answers: 2, tags: ['Math', 'Algebra'], time: '1w ago', topAnswer: 'Use substitution, elimination, or matrix methods to find the values of unknowns.' },
  { id: 5, question: 'What is the derivative of sin(x)?', count: 15, answers: 1, tags: ['Math', 'Calculus'], time: '1w ago', topAnswer: 'The derivative of sin(x) is cos(x).' },
];

export default function StudentForum() {
  const [selected, setSelected] = useState(null);
  const [newQ, setNewQ] = useState('');
  const [showAsk, setShowAsk] = useState(false);

  return (
    <div className="animate-fadeIn">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9' }}>Student Forum</h1>
          <p style={{ color: '#64748b' }}>Frequently asked doubts & community answers</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAsk(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Ask a Doubt
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {DOUBTS.map((d, i) => (
            <div key={d.id} className="card animate-fadeIn" style={{ animationDelay: `${i * 0.05}s`, cursor: 'pointer', borderColor: selected?.id === d.id ? '#06b6d4' : undefined }} onClick={() => setSelected(d)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {d.tags.map(t => <span key={t} className="badge badge-blue">{t}</span>)}
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{d.time}</span>
              </div>
              <p style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.5rem' }}>{d.question}</p>
              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem', color: '#64748b' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M14 9V5a3 3 0 00-6 0v4"/><path d="M18 9H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2v-9a2 2 0 00-2-2z"/></svg>
                  {d.count} asked
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                  {d.answers} answers
                </span>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="card animate-slideIn" style={{ alignSelf: 'flex-start', position: 'sticky', top: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: 700, color: '#e2e8f0', fontSize: '1rem' }}>Discussion</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ background: 'rgba(6,182,212,0.06)', borderRadius: 10, padding: '1rem', marginBottom: '1rem', border: '1px solid rgba(6,182,212,0.2)' }}>
              <p style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: '0.3rem' }}>{selected.question}</p>
              <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{selected.count} students asked · {selected.answers} answers</p>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.85rem', borderRadius: 10, background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600, marginBottom: '0.3rem' }}>✓ Best Answer</div>
                  <p style={{ color: '#e2e8f0', fontSize: '0.875rem', lineHeight: 1.6 }}>{selected.topAnswer}</p>
                </div>
              </div>
            </div>
            <textarea className="input-field" placeholder="Add your answer..." style={{ minHeight: 80, resize: 'vertical', marginBottom: '0.75rem' }} />
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Post Answer</button>
          </div>
        )}
      </div>

      {showAsk && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card animate-fadeIn" style={{ width: 460 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f1f5f9' }}>Ask a Doubt</h2>
              <button onClick={() => setShowAsk(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>✕</button>
            </div>
            <textarea className="input-field" placeholder="Type your question here..." style={{ minHeight: 100, resize: 'vertical', marginBottom: '1rem' }} value={newQ} onChange={e => setNewQ(e.target.value)} />
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowAsk(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowAsk(false)}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
