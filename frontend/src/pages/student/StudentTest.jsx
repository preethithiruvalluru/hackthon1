import React, { useState, useEffect, useRef } from 'react';

const QUESTIONS = [
  { id: 1, type: 'mcq', question: 'What is the quadratic formula for ax² + bx + c = 0?', options: ['x = (-b ± √(b²-4ac)) / 2a', 'x = (-b ± √(b²+4ac)) / 2a', 'x = (b ± √(b²-4ac)) / 2a', 'x = (-b ± √(b²-4ac)) / a'], correct: 0 },
  { id: 2, type: 'mcq', question: 'In a right triangle with legs a=3 and b=4, what is the hypotenuse?', options: ['5', '6', '7', '√25+9'], correct: 0 },
  { id: 3, type: 'mcq', question: 'Which of the following is NOT a type of triangle?', options: ['Equilateral', 'Isosceles', 'Quadrilateral', 'Scalene'], correct: 2 },
  { id: 4, type: 'descriptive', question: 'Explain the concept of coordinate geometry in 2-3 sentences.' },
  { id: 5, type: 'mcq', question: 'What is sin(90°)?', options: ['0', '1', '-1', '0.5'], correct: 1 },
];

export default function StudentTest() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [submitted, setSubmitted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (started && !submitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); setSubmitted(true); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, submitted]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  const progress = ((current + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (qi, val) => setAnswers(a => ({ ...a, [qi]: val }));

  const handleSubmit = () => {
    clearInterval(timerRef.current);
    setSubmitted(true);
  };

  const score = Object.entries(answers).reduce((acc, [qi, a]) => {
    const q = QUESTIONS[parseInt(qi)];
    return acc + (q.correct === a ? 1 : 0);
  }, 0);

  if (submitted) {
    const pct = Math.round((score / QUESTIONS.filter(q => q.type === 'mcq').length) * 100);
    return (
      <div className="animate-fadeIn" style={{ maxWidth: 600, margin: '0 auto', paddingTop: '2rem' }}>
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{pct >= 70 ? '🎉' : pct >= 50 ? '📚' : '💪'}</div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem' }}>Test Submitted!</h2>
          <div style={{ fontSize: '3rem', fontWeight: 900, color: pct >= 70 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444', marginBottom: '0.5rem' }}>{pct}%</div>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>MCQ Score: {score}/{QUESTIONS.filter(q => q.type === 'mcq').length} correct</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            {[{ label: 'Correct', val: score, color: '#10b981' }, { label: 'Incorrect', val: QUESTIONS.filter(q => q.type === 'mcq').length - score, color: '#ef4444' }, { label: 'Time Used', val: `${45 - Math.floor(timeLeft / 60)}m`, color: '#06b6d4' }].map(s => (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '1rem' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={() => { setSubmitted(false); setStarted(false); setCurrent(0); setAnswers({}); setTimeLeft(45 * 60); }}>
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="animate-fadeIn" style={{ maxWidth: 560, margin: '0 auto', paddingTop: '2rem' }}>
        <div className="card" style={{ padding: '2.5rem' }}>
          <div style={{ display: 'flex', align: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(99,102,241,0.1))', border: '1px solid rgba(6,182,212,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
            </div>
            <div>
              <h2 style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '1.1rem' }}>Mid Term Mathematics Quiz</h2>
              <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Class 10A • Scheduled</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {[{ label: 'Questions', val: QUESTIONS.length }, { label: 'Duration', val: '45 min' }, { label: 'Topics', val: 'Math 10A' }, { label: 'Passing', val: '60%' }].map(i => (
              <div key={i.label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '0.75rem' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.2rem', textTransform: 'uppercase', fontWeight: 600 }}>{i.label}</div>
                <div style={{ fontWeight: 700, color: '#e2e8f0' }}>{i.val}</div>
              </div>
            ))}
          </div>
          <div className="alert-warning" style={{ marginBottom: '1.5rem' }}>
            📌 Once started, the timer cannot be paused. Ensure you have a stable connection before proceeding.
          </div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }} onClick={() => setStarted(true)}>
            Start Test →
          </button>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[current];

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h2 style={{ fontWeight: 800, color: '#f1f5f9', fontSize: '1rem' }}>Mid Term Mathematics Quiz</h2>
        <div style={{ display: 'flex', align: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.4rem 0.85rem', borderRadius: 8, background: timeLeft < 300 ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${timeLeft < 300 ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.1)'}`, fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: timeLeft < 300 ? '#ef4444' : '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {mins}:{secs}
          </div>
          <button className="btn-danger" style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }} onClick={handleSubmit}>Submit</button>
        </div>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', align: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {QUESTIONS.map((_, i) => (
          <div key={i} onClick={() => setCurrent(i)} style={{ flex: 1, height: 5, borderRadius: 3, cursor: 'pointer', background: answers[i] !== undefined ? '#06b6d4' : i === current ? '#8b5cf6' : 'var(--border)', transition: 'background 0.2s' }} />
        ))}
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justify: 'space-between', align: 'center', marginBottom: '1rem', justifyContent: 'space-between' }}>
          <span className={`badge ${q.type === 'mcq' ? 'badge-blue' : 'badge-purple'}`} style={{ textTransform: 'uppercase' }}>{q.type}</span>
          <span style={{ color: '#64748b', fontSize: '0.85rem' }}>Q{current + 1} of {QUESTIONS.length}</span>
        </div>
        <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.6, marginBottom: '1.5rem' }}>{q.question}</p>

        {q.type === 'mcq' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {q.options.map((opt, oi) => (
              <button key={oi} onClick={() => handleAnswer(current, oi)} style={{ display: 'flex', align: 'center', gap: '0.75rem', padding: '0.85rem 1rem', borderRadius: 10, border: `1.5px solid ${answers[current] === oi ? '#06b6d4' : 'var(--border)'}`, background: answers[current] === oi ? 'rgba(6,182,212,0.1)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', color: answers[current] === oi ? '#06b6d4' : '#e2e8f0', fontWeight: answers[current] === oi ? 700 : 400, fontSize: '0.9rem', alignItems: 'center' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: answers[current] === oi ? '#06b6d4' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: answers[current] === oi ? 'white' : '#94a3b8', flexShrink: 0, border: `1px solid ${answers[current] === oi ? '#06b6d4' : 'var(--border)'}` }}>
                  {String.fromCharCode(65 + oi)}
                </div>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <textarea className="input-field" style={{ minHeight: 140, resize: 'vertical' }} placeholder="Type your answer here..." value={answers[current] || ''} onChange={e => handleAnswer(current, e.target.value)} />
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button className="btn-secondary" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>← Previous</button>
        {current < QUESTIONS.length - 1 ? (
          <button className="btn-primary" onClick={() => setCurrent(c => c + 1)}>Next →</button>
        ) : (
          <button className="btn-primary" onClick={handleSubmit} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>✓ Finish & Submit</button>
        )}
      </div>
    </div>
  );
}
